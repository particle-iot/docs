---
title: Enterprise Single Sign On (SSO)
layout: commonTwo.hbs
columns: two
description: Enterprise Single Sign On (SSO)

---

# {{{title}}}

Particle supports Single Sign-On (SSO) and automated provisioning of users for Enterprise customers. With SSO, users can securely authenticate themselves with the Particle Cloud and developer tools without the need to remember or manage a Particle-specific password. Additionally, Particle supports user provisioning through the System for Cross-domain Identity Management (SCIM) standard, enabling streamlined user provisioning and access control.

This documentation will guide you through the process of setting up and configuring SSO using SAML and user provisioning with SCIM on the Particle Cloud.

## Prerequisites

Before proceeding with the setup of SSO and user provisioning on the Particle Cloud, ensure you meet the following criteria:

* Particle Cloud account: SSO is available as an added feature to your new or existing Particle Professional or Enterprise [plans](https://www.particle.io/pricing/).
* Identity Provider (IdP): The selected Identity Provider must support SAML 2.0 for SSO configuration.
* SCIM-enabled user management system (optional): If your user management system supports SCIM 2.0, you'll be able to automate user provisioning.

For more information on enabling this feature, please contact our [Sales Team](https://www.particle.io/sales/).

<div  align="center">
<br />
<a href="https://www.particle.io/sales/" class="button">CONTACT SALES</a>
</div>


## Using SSO

Once SSO is configured for your organization, your users can sign in in two ways:

* **From Particle:** at [login.particle.io](https://login.particle.io), click **Enterprise Single Sign On** and enter your work email. You're redirected to your identity provider to sign in (Service Provider-initiated flow).
* **From your identity provider:** open the Particle Cloud application from your identity provider's app portal or dashboard (Identity Provider-initiated flow).

### Particle CLI

To sign in to the Particle CLI with SSO, use `particle login --sso`. For details, see [particle login](/reference/developer-tools/cli/#particle-login) in the CLI reference.

If your account is SSO-only (created by SCIM, or switched to SSO-only by Particle Support), `particle login` with a password won't work; use `--sso`.

## Configuring SSO with SAML on the Particle Cloud

### Step 1: Create an application in your identity provider

1. Create a SAML application in your identity provider according to its documentation.
2. Retrieve the necessary SAML metadata, including the Issuer URI, Single Sign-On URL, and X.509 certificate.

### Step 2: Ask Particle to configure SSO for your organization

1. Create a support ticket with your organization name, email domain, and the SAML metadata from the previous step.
2. Particle will reply to your ticket with a metadata XML file containing the Assertion Consumer Service (ACS) URL, entity ID, and the attribute mapping.

### Step 3: Complete application setup

In your identity provider (IdP), either upload the provided metadata XML file (if supported), or manually configure the integration using the ACS URL and entity ID.

To ensure proper provisioning and authentication, map the following attributes in your IdP to match the expected attribute names:

| Expected Attribute | Description |
| --- | --- |
| `email` | Primary email address of user |
| `firstName` | User’s first (given) name |
| `lastName` | User’s last (surname) name |


{{note op="start" type="note"}}
These exact attribute names (`email`, `firstName`, and `lastName`) must appear in the SAML assertion. Map them to the appropriate fields in your directory (e.g., email, givenName, surname) depending on your IdP.
{{note op="end"}}

Once configured, enable the application and assign it to users.

These steps allow users with an existing Particle account, and who belong to your organization, to sign in using SSO.

### Step 4: Test your SSO setup

Test the configuration from a private (incognito) browser window:

1. Go to [login.particle.io](https://login.particle.io) and click **Enterprise Single Sign On**.
2. Enter an email address from your company's domain.
3. Confirm that you're redirected to your identity provider's sign-in page.

Test this path even if signing in from your identity provider's app portal already works. Signing in from the portal, or from a browser that already has an active session, doesn't check how your email domain is routed, so a routing problem may only show up when a user types their email on login.particle.io.

If you see **"Your organization is not registered for Single Sign On with Particle"**, your email domain isn't routed to your identity provider yet. Contact Particle Support with the domain you entered.

## Troubleshooting

### "General non-success" error

The most common issue while setting up the SAML integration is mistakes in the attribute mappings. If one of the required attributes (`email`, `firstName`, `lastName`) is **missing or misspelled** in the SAML assertion, sign-in fails with a "general non-success" error like this.

![SSO error](/assets/images/sso/sso-error.png)

Verify the spelling and capitalization of the required mapping attributes: `email`, `firstName`, and `lastName`. Make sure each one is sent with exactly that name and without a namespace prefix.

Additional attributes that your identity provider sends are ignored and don't cause sign-in to fail.

### "Your organization is not registered for Single Sign On with Particle"

Your email domain isn't routed to your identity provider. See [Step 4: Test your SSO setup](#step-4-test-your-sso-setup).

## Configuring user provisioning with SCIM on the Particle Cloud

Configuring System for Cross-domain Identity Management (SCIM) will allow users who do not yet have a Particle account to log in and have access to your organization when you assign them the Particle Cloud application in your Identity Provider. It will also allow you to block or remove users when you unassign the Particle Cloud application (see [Deactivating and removing users](#deactivating-and-removing-users)).

Note that users created through SCIM will not have a password, so they will only be able to log in using SSO. Users who already had a Particle account keep their password (see [Existing Particle accounts](#existing-particle-accounts)).

{{note op="start" type="note"}}
Particle recommends keeping at least one administrator account with password access, created outside of SCIM, invited to the organization manually, and with the Administrator role. That way, someone can still sign in to manage your organization if your identity provider or the SSO configuration has a problem (for example, an expired or rotated signing certificate).
{{note op="end"}}

### Step 1: Create an API User

1. Create an API User with permission to manage team members using the [API User creation tool](https://console.particle.io/orgs/particle/team/api-user/create). Select your organization, and click the `teams.users:invite, teams.users:remove, teams.users:list, teams.users:update` scopes. We suggest using the friendly name "SSO user provisioning" for this API user.
  * Copy the access token (a 40-character string) as you will need it in the next step.

### Step 2: Configure SCIM in your identity provider

1. Navigate to the user provisioning section of your identity provider.
2. Type in the SCIM URL `https://api.particle.io/v1/orgs/<org_slug>/team/provision` where `<org_slug>` is the lowercase version of your organization name in the Console URL. The SCIM URL maybe be called Tenant URL.
![SSO error](/assets/images/sso/org-slug.png)
3. Enter the access token for the API user that you created in the previous step in the Secret Token field.

### Step 3: Provision users

1. In your identity provider, assign the Particle application to the desired users.
2. Wait for the identity provider to perform the next user synchronization (Azure Active Directory synchronizes users every 40 minutes).
3. Expect to see the user on the team page of your organization in the Particle Console.

### How users are matched

Particle matches SCIM users on **`userName`**, which must be the user's **email address**. The comparison isn't case-sensitive.

* When your identity provider provisions a user, Particle looks for an existing Particle account whose email equals `userName`.
  * **If the account doesn't exist**, Particle creates a new SSO-only account (no password) and adds it to your organization.
  * **If the account already exists**, Particle links that account to your organization instead of creating a new one.
* `externalId` and the `emails` attribute aren't used for matching.
* The only filter supported when listing users is `userName eq "user@example.com"`.

Make sure your identity provider sends the user's email address as `userName`.

### What SCIM keeps in sync

| Attribute | Behavior |
| --- | --- |
| `name.givenName`, `name.familyName` | Updated in Particle |
| `active` | `false` blocks the user from signing in, but they stay in the organization. `true` restores access. |
| `userName` / email | **Not updated.** Email changes in your identity provider aren't synced to Particle. See [Changing a user email address](#changing-a-user-email-address). |
| Any other attribute | Ignored |

### Deactivating and removing users

* **Deactivating** a user (`active: false`) blocks them from signing in, both with SSO and with a password. They stay in your organization, and reactivating them restores access.
* **Deleting** a user through SCIM removes them from your organization. Their Particle account isn't deleted.

Depending on your identity provider, unassigning the Particle Cloud application sends either a deactivation or a delete.

### Roles and access

* Provisioned users join your organization with the **Developer** role. An organization administrator can change the role in the Console.
* Roles aren't mapped from your identity provider.
* SSO and SCIM work at the organization level: provisioned users have access to all products in the organization.

### Existing Particle accounts

If a user already had a Particle account with the same email before SCIM was set up, SCIM links that account to your organization. These accounts:

* **Keep their password**, so the user can sign in with either SSO or their Particle password.
* **Don't show the "Enterprise SSO" label** in your organization's team list. The label only appears on accounts created by SCIM.

To make existing accounts SSO-only, contact Particle Support with the list of email addresses (or "all users in the organization except…"). Particle removes the password from those accounts and marks them as SSO accounts. After that, they can only sign in with SSO and show the "Enterprise SSO" label. Tell Particle Support which administrator accounts should keep password access.

## Changing a user email address

* **Only the user can change their own email.** Organization administrators can't change a member's email in the Console or through the API.
* To change it, the user signs in, goes to **Update Account** in their account settings at [login.particle.io](https://login.particle.io), enters the new email, and confirms with their current password.
* The change takes effect immediately; there's no verification step. Particle sends a notice to both the old and the new address.
* **Accounts created by SCIM can't change their email** this way, because they don't have a password. Contact Particle Support.
* SCIM doesn't sync email changes from your identity provider.

{{note op="start" type="note"}}
If a user's email will change, change it in Particle **before** you assign the user in your identity provider. If SCIM runs first, it creates a new SSO-only account with the new email. The old account then can't be changed to that address, because it's already in use, and Particle Support has to fix it.
{{note op="end"}}
