# Planted bugs: test lead only

Keep this file out of the published site. Switch bug mode on with `?bugs=on`, or on the Test lab page.

| ID | Area | Bug | Expected | How to spot it |
|---|---|---|---|---|
| B1 | Basket and checkout | VAT is added **on top** at 21%, while the label still says "incl. 6% VAT" | Prices include 6%; VAT = total − total/1.06 | Compare total with subtotal − discount + delivery |
| B2 | Basket | Discount code `OLIVE10` can be applied repeatedly and stacks | Second use: "This code is already applied." | Apply the code twice |
| B3 | Egg colour tool | Rooster/hen weighting is reversed (40% rooster, 60% hen) | 60% rooster + 40% hen | Marans ♂ × Araucana ♀ shows **lighter** than the reverse; explanation text says 40% |
| B4 | Basket | From 10 eggs of one product, one extra egg is charged | Line total = unit × qty | 10 × €1.00 shows €11.00 |
| B5 | Login | Password check ignores upper and lower case | Passwords are case-sensitive | Log in with `olive2027!` |
| B6 | Quiz movie | Question 2's egg is slightly too red (+14 on the red channel) | Matches the hex in the timeline table | Pixel check at (480,330), `t=23`, gives `#A4A46A` instead of `#96A46A` |
| B7 | Basket | Penedesenca costs €2.05 in the basket instead of €2.50 | Same price as in the shop | Compare shop and basket price |
| B8 | Shop, accessibility | "Add" buttons lose their accessible name (aria-label) | "Add Welsummer eggs to basket" | Screen reader or axe check |

Bug mode works the same in English, Dutch and French. Amounts are shown in the local format (for example B4 in Dutch: `€ 11,00`).

Ideas for more bugs: a missing translation, a French text that overflows its button, a broken breed link, a slow page, missing alt text, wrong sort order, or a timeout on checkout.
