
$(document).ready(function () {

    const decisionTreeUrl = '/assets/files/troubleshooting.json';
    let troubleshootingJson;
    let showPage;
    let firstPage;

    const redirectNote = async function(noteName) {
        const decisionTreeFetch = await fetch(decisionTreeUrl);

        const troubleshootingJson = await decisionTreeFetch.json();

        let page;
        for(const pageObj of troubleshootingJson.pages) {
            if (pageObj.note == noteName) {
                page = pageObj.page;
            }
        }

        if (page) {
            location.href = '/troubleshooting/troubleshooting/?p=' + page;
            return;
        }

    };

    const notePattern = /notes\/([^\/]+)/;
    const match = location.href.match(notePattern);
    if (match) {
        const noteName = match[1] + '.md';
        redirectNote(noteName);
    }

    $('.troubleshootingSearch').each(function() {
        const thisPartial = $(this);

        const searchUrl = '/assets/files/troubleshootingSearch.json';

        const run = async function() {
            const searchFetch = await fetch(searchUrl);
            const searchJson = await searchFetch.json();

            const lunrIndex = lunr.Index.load(searchJson);

            const resultsElem = $(thisPartial).find('.troubleshootingSearchResultsDiv');

            $(thisPartial).find('.troubleshootingSearchInput').on('input', function() {
                $(resultsElem).empty();
                $('.apiHelperTroubleshootingPageSearch').remove();
                
                const searchTerm = $(this).val();

                const titlesAdded = [];

                if (searchTerm.length >= 3) {
                    const searchResults = lunrIndex.search(searchTerm);


                    // console.log('search', {searchTerm, searchResults, troubleshootingJson});


                    for(const searchResult of searchResults) {
                        const page = parseInt(searchResult.ref);

                        const pageObj = troubleshootingJson.pages.find(e => e.page == page);
                        if (pageObj && pageObj.title && !titlesAdded.includes(pageObj.title)) {
                            // console.log('searchResult', pageObj);

                            const buttonElem = document.createElement('div');
                            $(buttonElem).addClass('apiHelperGiantButton');

                            const checkSpanElem = document.createElement('span');
                            $(checkSpanElem).html('&check; ');
                            $(checkSpanElem).hide();
                            $(buttonElem).append(checkSpanElem);

                            const textSpanElem = document.createElement('span');
                            $(textSpanElem).text(pageObj.title);
                            $(buttonElem).append(textSpanElem);

                            titlesAdded.push(pageObj.title);

                            $(buttonElem).on('click', function() {
                                showPage({page: pageObj.page, clearAllPages: true, searchPage: true, });
                                $(checkSpanElem).show();
                            });

                            $(resultsElem).append(buttonElem);
                        }                        
                        if (titlesAdded.length > 10) {
                            break;
                        }
                    }
                }
            });        
        };

        run();
    });



    if ($('.apiHelperTroubleshooting').each(function() {
        const thisPartial = $(this);

        const gaCategory = 'troubleshootingTool';
        const notesUrlBase = '/notes/';
        const environmentUrl = '/assets/files/environment.json';
        const hubSpotPortalId = '52114701'; // TODO: Update for production

        // Subject and content for the HubSpot form currently being displayed. Set in showPage.
        let hubSpotPrefill;

        // The form ready event is registered once, not per page, otherwise listeners would pile up
        // as the user navigates between pages.
        window.addEventListener('hs-form-event:on-ready', (event) => {
            const form = HubSpotFormsV4.getFormFromEvent(event);
            if (form && hubSpotPrefill) {
                if (apiHelper.auth) {
                    form.setFieldValue('0-1/email', apiHelper.auth.username);
                    form.setFieldValue('0-5/particle_login', apiHelper.auth.username);
                }

                // Top-level category the user selected from the home page
                if (hubSpotPrefill.category) {
                    form.setFieldValue('0-5/ticket_category', hubSpotPrefill.category);
                }

                form.setFieldValue('0-5/subject', hubSpotPrefill.subject);
                form.setFieldValue('0-5/content', hubSpotPrefill.content);
            }
        });

        // Get the title of the top level category (a page linked from the home page, 101) that the user
        // selected to get to the current page. This is "Order and billing questions", "Technical questions", 
        // or "Set up device or devices". Returns an empty string if the user did not come from the home page, 
        // such as the login help pages.
        const getTopLevelCategory = function() {
            const homePageObj = troubleshootingJson.pages.find(e => e.page == 101);
            const categoryPages = (homePageObj.buttons || []).filter(e => e.page).map(e => e.page);

            for(const stackObj of pageStack) {
                // The category page itself, or a page directly below it (such as Help with my order, 
                // which can also be reached from the login page)
                let categoryPage = categoryPages.find(e => e == stackObj.page);
                if (!categoryPage) {
                    categoryPage = categoryPages.find(e => {
                        const categoryPageObj = troubleshootingJson.pages.find(p => p.page == e);
                        return categoryPageObj && (categoryPageObj.buttons || []).some(b => b.page == stackObj.page);
                    });
                }
                if (categoryPage) {
                    const categoryPageObj = troubleshootingJson.pages.find(e => e.page == categoryPage);
                    return categoryPageObj.title || categoryPageObj['title-hidden'] || '';
                }
            }
            return '';
        };

        let partialOptions = [];
        const partialOptionsStr = $(thisPartial).data('options');
        if (partialOptionsStr) {
            partialOptions = partialOptionsStr.split(',');
        }
         
        const urlParams = new URLSearchParams(window.location.search);

        const parser = new DOMParser();

        const baseTitle = document.title;

        const startPage = $(thisPartial).data('page') ? parseInt($(thisPartial).data('page')) : undefined;

        // Content loaded at runtime
        let environmentJson;
           
        let pageStack = [];

        const updateUrl = function() {
            if (partialOptions.includes('noUpdateUrl')) {
                return;
            }

            let query = '?p=';
            for(const p of pageStack) {
                query += p.page + ','
            }
            history.pushState(null, '', query);
        }

        const isStatusVisible = function() {
            for(const p of pageStack) {
                if (p.statusVisible) {
                    return true;
                }
            }
            return false;
        }

        const clearPagesBelow = function(page) {
            for(let ii = 0; ii < pageStack.length; ii++) {
                if (pageStack[ii].page == page) {
                    $(pageStack[ii].pageDivElem).find('.apiHelperGiantButtonSelected').removeClass('apiHelperGiantButtonSelected');

                    for(let jj = ii + 1; jj < pageStack.length; jj++) {
                        $(pageStack[jj].pageDivElem).remove();
                    }
                    pageStack.splice(ii + 1);
                    break;
                }
            }
            updateUrl();
        };

        const clearAllPages = function() {
            $(firstPage).hide();

            for(let ii = 0; ii < pageStack.length; ii++) {
                $(pageStack[ii].pageDivElem).remove();
            }
            pageStack = [];
            updateUrl();
        }

        const getParentEnvironment = function() {
            if (pageStack.length) {
                return pageStack[pageStack.length - 1].pageObj.curEnvironment;
            }   
            else {
                return environmentJson;
            }
        }

        showPage = async function(pageOptions) {
            const pageObj = troubleshootingJson.pages.find(e => e.page == pageOptions.page);
            if (!pageObj) {
                // Invalid page, or a page that no longer exists (such as a saved URL to an old
                // Zendesk ticket form). The caller falls back to the default page.
                analytics.track('invalidPage', {category:gaCategory, label:pageOptions.page});
                return false;
            }
            if (pageOptions.clearAllPages) {
                clearAllPages();
            }

            if (pageObj.doNotRestore && pageOptions.loadPath) {
                return false;
            }
            if (pageStack.find(e => e.page == pageOptions.page)) {
                analytics.track('pageLoop', {category:gaCategory, label:pageOptions.page});
                return false;
            }
            pageObj.curEnvironment = Object.assign({}, getParentEnvironment());
            if (pageObj.environment) {
                pageObj.curEnvironment = Object.assign(pageObj.curEnvironment, pageObj.environment);
            }

            const handlebarsExpand = function(handlebarsTemplate) {
                const template = Handlebars.compile(handlebarsTemplate);
                return template(pageObj.curEnvironment);
            }

            analytics.track('showPage', {category:gaCategory, label:pageOptions.page});

            const pageDivElem = document.createElement('div');
            $(pageDivElem).data('page', pageOptions.page);
            $(pageDivElem).addClass('apiHelperTroubleshootingPage');


            if (pageOptions.searchPage) {
                $(pageDivElem).addClass('apiHelperTroubleshootingPageSearch');
            }

            if (pageObj.title) {
                const titleElem = document.createElement('h3');
                $(titleElem).text(pageObj.title);
                $(pageDivElem).append(titleElem);    

                document.title = pageObj.title + ' - ' + baseTitle;
            }
            if (pageObj.description) {
                const descriptionElem = document.createElement('div');
                $(descriptionElem).text(handlebarsExpand(pageObj.description));
                $(pageDivElem).append(descriptionElem);    
            }

            if (pageObj.note) {
                const url = notesUrlBase + pageObj.note.replace('.md', '/index.html');

                const noteFetch = await fetch(url);
                const noteText = await noteFetch.text();                

                const noteDocument = parser.parseFromString(noteText, 'text/html');

                const noteElem = document.createElement('div');
                $(noteElem).html($(noteDocument).find('.content'));
                $(pageDivElem).append(noteElem);
            }

            let firstStepPage;


            if (pageObj.steps) {
                for(let stepIndex = 0; stepIndex < pageObj.steps.length; stepIndex++) {
                    let stepObj = pageObj.steps[stepIndex];

                    let title = stepObj.title;
                    if (!title && stepObj.page) {
                        // If no title, use the target page title

                        let targetPageObj = troubleshootingJson.pages.find(e => e.page == stepObj.page);
                        title = targetPageObj.title;
                    }
                    title = (stepIndex + 1) + '. ' + title;

                    const buttonElem = document.createElement('div');
                    $(buttonElem).addClass('apiHelperGiantButton');

                    if (pageOptions.next && pageOptions.next == stepObj.page) {
                        $(buttonElem).addClass('apiHelperGiantButtonSelected');
                    }

                    $(buttonElem).text(title);

                    $(buttonElem).on('click', function() {
                        clearPagesBelow(pageOptions.page);
                        $(buttonElem).addClass('apiHelperGiantButtonSelected');

                        if (stepObj.page) {
                            showPage({page: stepObj.page});
                        }
                    });

                    if (stepIndex == 0 && !pageOptions.loadPath) {
                        firstStepPage = stepObj.page;
                        $(buttonElem).addClass('apiHelperGiantButtonSelected');
                    }

                    stepObj.buttonElem = buttonElem;

                    $(pageDivElem).append(buttonElem);
                }              
            }

            if (pageObj.buttons) {
                for(const buttonObj of pageObj.buttons) {
                    if (buttonObj.orgRequired && !apiHelper.selectedOrg) {
                        continue;
                    }
                    if (buttonObj.nonOrgRequired && !!apiHelper.selectedOrg) {
                        continue;
                    }
                    if (buttonObj.enterpriseRequired) {
                        if (!apiHelper.orgInfo || !apiHelper.orgInfo.isEnterprise) {
                            // Not enterprise
                            continue;
                        }
                    }

                    if (buttonObj.hidden) {
                        continue;
                    }

                    let title = buttonObj.title;
                    if (!title && buttonObj.page) {
                        // If no title, use the target page title

                        let targetPageObj = troubleshootingJson.pages.find(e => e.page == buttonObj.page);
                        title = targetPageObj.title;
                    }
                    
                    const buttonElem = document.createElement('div');
                    $(buttonElem).addClass('apiHelperGiantButton');

                    if (!buttonObj.nextStep) {
                        if (!buttonObj.detail) {
                            $(buttonElem).text(title);
                        }
                        else {
                            // Has multi-line button
                            const topElem = document.createElement('div');
                            $(topElem).text(title);
                            $(buttonElem).append(topElem);
    
                            const bottomElem = document.createElement('div');
                            $(bottomElem).addClass('apiHelperGiantButtonDetail');
                            $(bottomElem).text(buttonObj.detail);
                            $(buttonElem).append(bottomElem);
                            
                        }
    
                        if (pageOptions.next && pageOptions.next == buttonObj.page) {
                            $(buttonElem).addClass('apiHelperGiantButtonSelected');
                        }
    
                        if (buttonObj.swatch) {
                            const swatchElem = document.createElement('div');
                            $(swatchElem).addClass('apiHelperGiantButtonSwatch');
                            $(swatchElem).css('background-color', buttonObj.swatch);
                            $(buttonElem).append(swatchElem);                    
                        }
        
                        $(buttonElem).on('click', function() {
                            clearPagesBelow(pageOptions.page);
                            $(buttonElem).addClass('apiHelperGiantButtonSelected');
    
                            if (buttonObj.loginService) {
                                const curPage = window.location.href;
                                analytics.track('loginService', {category:gaCategory, label:buttonObj.loginService});
                                window.location.href = 'https://login.particle.io/' + buttonObj.loginService + '?redirect=' + curPage;                        
                            }
                            else
                            if (buttonObj.page) {
                                showPage({page: buttonObj.page});
                            }
                            else
                            if (buttonObj.url) {
                                analytics.track('buttonUrl', {category:gaCategory, label:buttonObj.url});
                                window.location.href = buttonObj.url;                        
                            }
                        });
    
                    }
                    else {
                        // nextStep is true
                        let stepsPageIndex = pageStack.length - 1;
                        let nextPage;
                        let nextButtonElem;

                        while(stepsPageIndex >= 0 && !pageStack[stepsPageIndex].pageObj.steps) {
                            stepsPageIndex--;
                        }
                        if (stepsPageIndex >= 0) {
                            stepsPageObj = pageStack[stepsPageIndex].pageObj;

                            for(let ii = 0; ii < stepsPageObj.steps.length; ii++) {
                                if (stepsPageObj.steps[ii].page == pageOptions.page) {
                                    if ((ii + 1) < stepsPageObj.steps.length) {
                                        nextPage = stepsPageObj.steps[ii + 1].page;
                                        nextButtonElem = stepsPageObj.steps[ii + 1].buttonElem;
                                    }
                                }
                            }
                        }

                        if (nextPage) {
                            if (title) {
                                $(buttonElem).text(title);
                            }
                            else {
                                $(buttonElem).text('Continue to the next step');
                            }
                        }
                        else {
                            $(buttonElem).text('All steps completed!');
                        }

                        $(buttonElem).on('click', function() {
                            clearPagesBelow(stepsPageObj.page);
                            if (nextPage) {
                                showPage({page: nextPage});
                                $(nextButtonElem).addClass('apiHelperGiantButtonSelected');
                            }
                        });
                    }


                    $(pageDivElem).append(buttonElem);
                }                    
            }

            if (pageObj.hubSpotForm) {
                // The HubSpot form handles the submission. We just display it and prefill the
                // email (if logged in), subject, and content.
                //
                // If the page has inputs (text, textarea, date, select), those are displayed first. When the user
                // clicks Continue, the values are put into the content (hubSpotContent, which can use {{id}} 
                // for each input id) and the HubSpot form is displayed below.
                const hubSpotFormId = (typeof pageObj.hubSpotForm == 'string') ? pageObj.hubSpotForm : troubleshootingJson.hubSpotFormId;

                const hubSpotWrapper = document.createElement('div');

                const showHubSpotForm = function(inputValues) {
                    let content = '';
                    const inputs = pageObj.inputs || [];

                    if (pageObj.hubSpotContent) {
                        content = Array.isArray(pageObj.hubSpotContent) ? pageObj.hubSpotContent.join('\n') : pageObj.hubSpotContent;
                    }
                    else {
                        // No template, just list the inputs in order
                        content = inputs.map(e => e.label + ': {{' + e.id + '}}\n').join('\n');
                    }
                    
                    // The content is plain text, so don't HTML escape the values
                    const template = Handlebars.compile(content, {noEscape: true});
                    content = template(Object.assign({}, pageObj.curEnvironment, inputValues));

                    hubSpotPrefill = {
                        category: getTopLevelCategory(),
                        subject: pageObj.hubSpotSubject || pageObj.title || '',
                        content,
                    };

                    const scriptObj = document.createElement('script');
                    $(scriptObj).attr('src', 'https://js.hsforms.net/forms/embed/' + hubSpotPortalId + '.js');
                    $(scriptObj).attr('defer', true);
                    $(hubSpotWrapper).append(scriptObj);

                    const divObj = document.createElement('div');
                    $(divObj).addClass('hs-form-frame');
                    $(divObj).attr('data-region', 'na1');
                    $(divObj).attr('data-form-id', hubSpotFormId);
                    $(divObj).attr('data-portal-id', hubSpotPortalId);
                    $(hubSpotWrapper).append(divObj);
                };

                $(pageDivElem).append(hubSpotWrapper);

                if (pageObj.inputs && pageObj.inputs.length) {
                    const inputsDiv = document.createElement('div');
                    $(inputsDiv).addClass('apiHelperTroubleshootingInputs');

                    let inputElems = [];

                    const getValues = function() {
                        let values = {};
                        for(const e of inputElems) {
                            values[e.inputObj.id] = ($(e.valElem).val() || '').trim();
                        }
                        return values;
                    };

                    for(const inputObj of pageObj.inputs) {
                        const fieldDivElem = document.createElement('div');
                        $(fieldDivElem).addClass('apiHelperTroubleshootingField');

                        const labelElem = document.createElement('label');
                        $(labelElem).text(inputObj.label + (inputObj.required ? ' (required)' : ' (optional)'));
                        $(fieldDivElem).append(labelElem);

                        let valElem;
                        const type = inputObj.type || 'text';
                        if (type == 'select') {
                            valElem = document.createElement('select');
                            $(valElem).addClass('apiHelperSelect');

                            const optionElem = document.createElement('option');
                            $(optionElem).text('-');
                            $(optionElem).prop('value', '');
                            $(valElem).append(optionElem);

                            for(const opt of inputObj.options) {
                                const optionElem = document.createElement('option');
                                $(optionElem).text(opt);
                                $(optionElem).prop('value', opt);
                                $(valElem).append(optionElem);
                            }
                        }
                        else
                        if (type == 'textarea') {
                            valElem = document.createElement('textarea');
                            $(valElem).attr('rows', '6');
                            $(valElem).attr('cols', '100');
                        }
                        else {
                            valElem = document.createElement('input');
                            $(valElem).attr('type', (type == 'date') ? 'date' : 'text');
                            if (type == 'text') {
                                $(valElem).attr('size', '60');
                            }
                        }
                        const idStr = 'apiHelperInput_' + pageOptions.page + '_' + inputObj.id;
                        $(valElem).attr('id', idStr);
                        $(labelElem).attr('for', idStr);

                        const entryElem = document.createElement('div');
                        $(entryElem).addClass('apiHelperTroubleshootingInput');
                        $(entryElem).append(valElem);
                        $(fieldDivElem).append(entryElem);

                        if (inputObj.description) {
                            const descriptionElem = document.createElement('div');
                            $(descriptionElem).addClass('apiHelperTroubleshootingDescription');
                            $(descriptionElem).text(inputObj.description);
                            $(fieldDivElem).append(descriptionElem);
                        }

                        $(inputsDiv).append(fieldDivElem);
                        inputElems.push({inputObj, valElem});
                    }

                    const continueButtonElem = document.createElement('button');
                    $(continueButtonElem).text(pageObj.continueButtonTitle || 'Continue');
                    $(inputsDiv).append(continueButtonElem);

                    const changeButtonElem = document.createElement('button');
                    $(changeButtonElem).text('Change answers');
                    $(changeButtonElem).hide();
                    $(inputsDiv).append(changeButtonElem);

                    const validateInputs = function() {
                        const values = getValues();
                        const isValid = inputElems.every(e => !e.inputObj.required || values[e.inputObj.id] != '');
                        $(continueButtonElem).prop('disabled', !isValid);
                    };
                    $(inputsDiv).on('input change', validateInputs);

                    $(continueButtonElem).on('click', function() {
                        showHubSpotForm(getValues());

                        // Lock the inputs. The HubSpot form cannot be updated after it's displayed, so to
                        // make changes, the user must use Change answers, which removes the form.
                        for(const e of inputElems) {
                            $(e.valElem).prop('disabled', true);
                        }
                        $(continueButtonElem).hide();
                        $(changeButtonElem).show();

                        if (hubSpotWrapper.scrollIntoView) {
                            hubSpotWrapper.scrollIntoView();
                        }
                    });

                    $(changeButtonElem).on('click', function() {
                        $(hubSpotWrapper).empty();
                        hubSpotPrefill = undefined;
                        for(const e of inputElems) {
                            $(e.valElem).prop('disabled', false);
                        }
                        $(changeButtonElem).hide();
                        $(continueButtonElem).show();
                        validateInputs();
                    });

                    validateInputs();
                    // Keep the inputs above the form
                    $(inputsDiv).insertBefore(hubSpotWrapper);
                }
                else {
                    showHubSpotForm({});
                }
            }

            let statusVisible = false;

            if (pageObj.showStatus && !isStatusVisible()) {
                statusVisible = true;

                const iframeElem = document.createElement('iframe');
                $(iframeElem).attr('src', 'https://status.particle.io');
                $(iframeElem).attr('title', 'Particle status page');
                $(iframeElem).attr('width', '800');
                $(iframeElem).attr('height', '500');
                $(pageDivElem).append(iframeElem);
            }


            $(thisPartial).append(pageDivElem);

            if (!firstPage) {
                firstPage = pageDivElem;
            }

            if (!pageOptions.noUpdateUrl) {
                pageStack.push({
                    page: pageOptions.page,
                    pageObj,
                    pageDivElem,
                    statusVisible,
                });    
            }

            
            if (!partialOptions.includes('noScroll')) {
                // Scroll new page into view
                const pos = $(pageDivElem).position().top;
                $('.content-inner').scrollTop(pos);
            }
            
            if (!pageOptions.noUpdateUrl) {
                updateUrl();
            }

            if (firstStepPage) {
                showPage({page: firstStepPage});
            }

            return true;
        };

        const loadPath = async function(path) {
            let loadedPage = false;

            for(let ii = 0; ii < path.length; ii++) {
                const page = path[ii];
                const next = ((ii + 1) < path.length) ? path[ii + 1] : undefined;

                const res = await showPage({page, next, loadPath: true});
                if (!res) {
                    break;
                }
                loadedPage = true;
            }    
            return loadedPage;
        };

        const run = async function() {
            const decisionTreeFetch = await fetch(decisionTreeUrl);
            const environmentFetch = await fetch(environmentUrl);

            troubleshootingJson = await decisionTreeFetch.json();
            environmentJson = await environmentFetch.json();

            if (apiHelper.auth || startPage) {
                // Have a token, verify it
                let showDefaultPage = true;

                const pageListStr = urlParams.get('p');
                if (pageListStr) {
                    let loadPagesArray = [];
                    for(const p of pageListStr.split(',')) {
                        if (p != '') {
                            loadPagesArray.push(parseInt(p));
                        }
                    }

                    if (loadPagesArray.length >= 1 && loadPagesArray[0] == 100) {
                        // Was showing the need to login page, go to the default page instead
                        showDefaultPage = true;
                    }
                    else
                    if (loadPagesArray.length == 1) {
                        let pageObj = troubleshootingJson.pages.find(e => e.page == loadPagesArray[0]);
                        if (pageObj && pageObj.paths) {
                            showDefaultPage = !await loadPath(pageObj.paths[0]); 
                        }
                        else {
                            // If the page does not exist (such as a saved link to an old ticket form),
                            // showPage returns false and we show the default page.
                            showDefaultPage = !await showPage({page: loadPagesArray[0]}); 
                        }
                    }
                    else
                    if (loadPagesArray.length > 1 || loadPagesArray[0] != 100) {
                        // Not the no auth page
                        // If the first page is invalid, show the default page. If a later page is
                        // invalid, stay on the last valid page.
                        showDefaultPage = !await loadPath(loadPagesArray); 
                    }
                }

                if (showDefaultPage) {
                    await showPage({page: (startPage ? startPage : 101)});
                }
            }
            else {
                // No token
                await showPage({page: 100, noUpdateUrl: true});
            }
    
        };
        run();


    }));
});

