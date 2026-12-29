# FirstOne

*Web Analytics at FH JOANNEUM · Helma Arjmand and Alena Vodopianova*

You have €60 to spend on jeans. One pair costs €19.99. Another is down from €65 to €39, a 40% discount. Which is the better deal? We built [FirstOne](https://h75c50.yaka.fh-joanneum.at/firstone-website/index.html), a fictional shopping assistant, around the idea that two people with the same budget can have very different answers.

## From preferences to price alerts

The welcome tour asks five questions, one at a time. Visitors choose a department, a product category, a budget and their favourite stores. The final question asks what makes a deal worthwhile. That answer determines which offers appear first. A progress bar shows how far visitors have come, and they can go back to change any answer. We show up to three matches so shoppers can compare them at a glance.

We introduce **FirstOne Plus** only after visitors see their results. Imagine you like the €39 pair but would buy it only if the price dropped below €30. Now a price alert has a clear purpose. Visitors can try a monthly (€3.99) or yearly (€29.99) plan or continue for free. Checkout is simulated, so confirming a plan creates no subscription or charge.

## What we want to learn

Are shoppers looking for the biggest discount more likely to choose Plus than those looking for the lowest price? To explore this, we plan to compare **paywall conversion** across the two groups. For each group, we measure the percentage of visitors who confirm a plan after reaching the pricing screen. We count confirmations only and track the free option separately.

Google Analytics 4 events also let us follow the **user funnel** from the first question to the final choice. If many visitors leave at the budget question, for example, we could test simpler price ranges and see whether more people finish the tour.

## Implementation and privacy

We built FirstOne with HTML, CSS and vanilla JavaScript. The browser filters and ranks sample offers locally, so the full tour works even if visitors reject analytics cookies. The cookie banner asks for consent before loading Google Analytics. Visitors can withdraw consent through **Cookie settings** in the footer. Our analysis covers only those who opt in. The [privacy policy](privacy.html) explains data collection, retention and visitors’ rights under the GDPR. The [imprint](imprint.html) lists the project contacts.
