---
title: How to send Tally invoices on WhatsApp automatically
slug: send-tally-invoices-on-whatsapp-automatically
category: AI & Automation
excerpt: What TallyPrime can do on its own, how to set it up, where it stops and when a custom integration helps.
status: draft
before publishing:
  - Try the steps on a current TallyPrime release and add screenshots if you like.
  - Check Tally's help pages again for changes.
---

Sending each invoice by hand takes time, and some never get sent. TallyPrime has its own WhatsApp feature. Try it first.

## What you need

According to [Tally's help page](https://help.tallysolutions.com/share-documents-using-whatsapp-for-business/) and its [FAQ](https://help.tallysolutions.com/share-documents-using-whatsapp-for-business-faq/):

- TallyPrime Release 4.0 or later, where the feature was introduced.
- A valid TSS (Tally Software Services) subscription.
- The TallyPrime with WhatsApp for Business subscription, which is annual by default.
- A business verified with Meta and a registered business WhatsApp number.
- Message templates approved by Meta.
- An internet connection.

Meta charges for each message according to its rate card and the message type.

## Set it up

- Sign up for the service and verify your business with Meta.
- Activate the subscription.
- Add your registered WhatsApp number in TallyPrime. Tally's FAQ gives the path: Alt+M (Share), then Manage, then WhatsApp Nos.
- Get your templates approved.
- Save the WhatsApp number in each customer's ledger.

## Send after saving a voucher

Open the sales voucher type, press F12 and set **Allow sharing voucher through WhatsApp after saving** to Yes. This lets you send the invoice as part of saving it.

## Where the built-in feature stops

Tally's FAQ lists these limits:

- Documents cannot be sent to a WhatsApp group.
- Several documents cannot be attached to one message.
- Messages cannot be scheduled.
- Sending does not work through Tally remote access or in Education mode.

## When a custom integration helps

A [Tally integration](/services/automation-first/tally-integration) is useful when you need:

- Payment reminders on fixed days, without anyone clicking.
- Replies and delivery status recorded in a CRM.
- Different rules for different customers or branches.
- Orders from a website or app going into Tally.

TallyPrime can accept XML requests over HTTP, by default on port 9000, as described in [Tally's developer guide](https://help.tallysolutions.com/developer-reference/integration-capabilities/method-specific-integration/xml/). TallyPrime must be running with the company loaded. A good integration waits and retries when it is closed.

## Before you automate

- Check customer mobile numbers in your ledgers.
- Get customers' permission to message them.
- Test with your own number first.
- Decide who handles replies.

Need help with setup or reminders? [Contact us](/contact).
