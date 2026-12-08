# Content for the marked-essays resource. Markers: {k:..} {a:..} {n:..} {e:..} = credit (knowledge, application,
# analysis, evaluation); {x1:..} = a missed-mark spot, numbered to match the panel; {del:..} = struck through by the student.
ESSAYS = [
dict(
 id="e1", tab="Supermarkets (12)", title="Supermarket monopsony power", cmd="Discuss", marks="12 marks",
 q="With reference to Figure 2 and Extract A, discuss the possible impact of supermarket monopsony power on both food suppliers and consumers.",
 ctx="June 2017 Paper 1, 6(b). Extract A describes a supermarket price war that pressures food suppliers (price-cutting, late payment, charges for packaging and promotions). Figure 2 shows the share of suppliers saying each supermarket fails the Groceries Code of Conduct.",
 score="7 / 12", split="Knowledge, application and analysis about 5 / 8, evaluation about 2 / 4",
 essay="""{k:Monopsony power of supermarkets (the big 4) is they can influence the price and term agreed with the food suppliers.} {a:In terms of term agreed, the supermarket forced the supplier to pay excessive amount for packaging specified by supermarkets' requests and delay of payments.} {a:The big 4 have high bargaining power, they practise price-cutting causing more than 50% of food supplier struggling.} Market equilibrium is at S=D, Qe and Pe. However, supermarkets aim at profit maximisation, {x1:equating MRP and MC}, paying P1 which is lower than Pe. {n:This reduces producer surplus for food supplier, creating Dead Weight Lost,} {a:almost 90% of foods supplier is small, making them harder to negotiate with the supermarkets.} {n:As they are selling at P1, lower than AC, making it hard to make normal profit. Some supplier leave the market.}

However, {x2:the market structure is more like an oligopolistic one}, {e:supplier can switch buyers e.g. Aldi, who only fail to the Code with 6%, the lowest,} compare to Tesco with {x3:38%}. {e:Also, the big 4 may not exploit their monopsony power as if they are put pressure from the GCA, 1% of their annual sale will be deducted if they break the rule.}

{n:Consumer may be beneficial from the monopsony power. Since the input cost is low at P1, they may pass on to consumer with low price,} {x4:achieving allocative efficiency where P=MC which increases consumer surplus.} {n:If the supermarket don't lower the price, they might allocate their supernormal profit to R&D, achieving dynamic efficiency for improving services e.g. investing on self-checkout machine to increase efficiency which increases consumer welfare.} Also, supermarket may introduce more types of product which increases consumer's choice and satisfaction.

However, {x5:supermarkets having monopsony power usually aim at profit maximisation, from MC1=MR to MC2=MR but still charge P1, with profit of P1ADF.} Therefore, even the cost decreases to AC2, supermarkets may not immediately decrease the price to P2 {x6:due to imperfect information about the MR and the supermarket only demand Q1 quantity of food from the supplier. Therefore, there is not enough supply of food to consume at Q2 to charge lower price at P2.} As a result, consumer have less choice which decreases its welfare.

{e:However, it depends on the suppliers' PES. Usually food suppliers, farming, have inelastic in supplying, which means Q.S is not responsive to P because the factor of production can't be changed in short run. Therefore, in short run, consumer's choice may not decrease, and be able to consume at Q2.}""",
 earned=[("K","Identifies monopsony power and what it lets the supermarkets do to the terms and price."),
         ("A","Uses the extract well: packaging charges, late payment, price-cutting, over 50% of suppliers struggling, almost 90% small businesses."),
         ("N","Sound chain for suppliers: price paid below the competitive price, below AC, no normal profit, exit."),
         ("E","Counter-points with context: suppliers can switch buyers (Aldi), the Groceries Code Adjudicator's 1% fine, and short-run supply being price inelastic in farming."),
         ("E","Second \"However\" challenges the consumer benefit: a profit-maximising supermarket may keep the cost saving and not cut its price. The point counts even though the diagram used for it is muddled.")],
 missed=["Uses MRP and MC. A monopsony equates the marginal cost of the input (MCI, above the supply curve) with MRP.",
         "Oligopoly describes sellers. For buyers the word is oligopsony.",
         "Figure 2 shows Tesco just over 30%, not 38%. A figure misread costs application marks.",
         "P = MC is the test for a seller's price. It belongs to a different diagram and does not follow from a lower price paid to suppliers.",
         "Switches to a monopoly profit diagram (MR, P1ADF) with no link back to monopsony or to consumers.",
         "Two ideas (imperfect information about MR, not enough supply at Q2) appear without steps to get there, so the chain cannot be credited."],
 omitted=["No weighing of the two sides: no final judgement on who is hurt or helped more.",
          "The consumer downside is mentioned but not developed (less variety and quality if small suppliers exit).",
          "Diagram labels are not clean enough to follow the exact shift without guessing."],
 her=['herMonopsony', 'herCostfall'],
 dgnotes=[('ok', 'The monopsony diagram has the right shape: MC above S = AC, D = MRP, and a comparison of Pe and Qe with P1 and Q1.'), ('ok', 'Deadweight loss is marked between the curves.'), ('miss', 'The curve above supply should be labelled MCI (or ME), not MC, and D = MRP was relabelled while writing, so the labels are hard to follow.'), ('miss', "The second diagram (AR, MR, MC1 = AC1, MC2 = AC2) is a seller's diagram for the supermarket's own pricing. The text does not say why it switches model, so it reads as a different theory.")],
 diagram="A monopsony diagram: price/cost on the vertical axis, quantity on the horizontal axis. Draw S = AC sloping up, MCI above it, and D = MRP sloping down. Mark the competitive point (Pc, Qc) where S meets D. Mark Qm where MCI = MRP, then read the price Pm down on the S curve. Shade the lost producer surplus and the deadweight loss.",
 improved="""{k:Monopsony power exists when one or a few large buyers dominate a market, so sellers have little choice over who to sell to.} {a:The big four supermarkets buy most of what UK food suppliers produce, and Extract A says that during the price war they have cut prices, delayed payments and charged suppliers for packaging and promotions.} {n:With few other buyers, a supplier is likely to accept these terms. The supermarket buys where the marginal cost of buying equals the value to it (MCI = MRP), which is a lower quantity than in a competitive market, and it pays only the price on the supply curve at that quantity, which is below the competitive price.} {n:If that price falls below suppliers' average cost they earn losses. The extract says almost 90% of struggling suppliers are small and medium businesses, which have little cash to absorb these losses, so some may leave the market. Suppliers are therefore likely to be worse off.}

[[dg:mono1]]

{n:The same lower costs could benefit consumers. If retail is competitive, supermarkets are likely to pass some of the saving on as lower shelf prices, and the extract reports the price consumers pay for food falling by 1.7%.} {a:Pressure from Aldi and Lidl, which are winning shoppers from the big four, makes this pass-through more likely.} {n:Lower prices could raise consumer surplus, and supernormal profit kept by supermarkets could fund investment in services such as self-checkouts.}

{e:However, the harm to suppliers may be smaller than it first appears if they can switch buyers. Figure 2 shows just over 30% of suppliers say Tesco fails the Groceries Code, but only around 6% say this of Aldi, so a supplier could look for a better buyer. The Groceries Code Adjudicator can fine a supermarket up to 1% of annual sales, which may deter the worst behaviour, although the extract says suppliers fear losing contracts if they complain.} {e:The gain to consumers is also uncertain in the long run. If many suppliers leave, supply and variety could fall and prices could rise again. Because farm supply is price inelastic in the short run, the effect of exit may take time to appear.}

{e:Overall, suppliers are more likely to be harmed than consumers are to gain, because the harm is concentrated and could be permanent, while consumer gains depend on how competitive retailing stays. The most significant factor is whether suppliers have alternative buyers, as this decides whether low prices lead to exit.}""",
 changes=[("Suppliers and consumers get a paragraph each, with one chain each.","The examiner can follow each chain, so analysis marks are earned for developed steps rather than lost in a pile-up."),
          ("The monopsony model is used throughout (MCI = MRP, price read off the supply curve).","The P = MC and monopoly-diagram detours are removed, so there is no wrong theory to lose marks on."),
          ("\"Oligopolistic\" is not used, and Figure 2 is read as just over 30% for Tesco and about 6% for Aldi.","Accurate use of data and terms secures application marks that were lost on a misread bar."),
          ("Evaluation tests links in the chain (switching buyers, Groceries Code, price elasticity of supply) and uses numbers.","Evaluation that is tied to the context and justified is what earns the AO4 marks."),
          ("The final paragraph says which side is more affected and names the most significant factor.","A judgement that weighs the sides is what separates the middle and top evaluation bands.")],
 band="10 to 12 / 12"),

dict(
 id="e2", tab="Amazon (25)", title="Amazon and book publishers", cmd="Evaluate", marks="25 marks",
 q="Evaluate the likely costs of a monopsony operating in a market such as book retailing.",
 ctx="October 2020 Paper 1, Q8. The stem says Amazon uses its market power to push down the prices it pays publishers, and that a publisher that refuses may find Amazon delaying its delivery, raising its prices or steering customers to other publishers.",
 score="14 / 25", split="Knowledge, application and analysis about 9 / 16, evaluation about 5 / 9",
 essay="""{k:Amazon is the online retailer monopsony, having monopsony power. It can influence the price of book from the publishers due to high bargaining power.} {n:In a competitive book market, the price is at Pe. However, profit maximising monopsonist, Amazon takes the price at P1 and demanded at Q1,} {x1:when MC = D}. {n:The publisher is forced to lower the selling price below AC, so no normal profit can be made.} {a:If they refuse to decrease to price to P1, Amazon may delay their delivery} {x2:which decreases consumer satisfaction. The brand image would also decrease, which could lead to fall in demand.} {a:Also, Amazon may raise the price and steering consumers to other publishers.} {x3:As a result, total sale decreases, revenue decreases, making no normal profit may cause the publisher to leave the market.}

{e:However, the cost depends on the availability of alternative retailers. Publishers could choose to sell their physical book to physical book stores like Waterstones. In a physical book store, consumer can't be steered away. As there are more alternative retailers, Amazon's monopsony power decreases, therefore, publisher may negotiate to set the price near to Pe.} {e:Also, publisher can be a monopoly e.g. Penguin, creating a bilateral monopoly.} {x4:Therefore, both Amazon and the publisher have equal power and the price maybe set at Pe and higher making the publisher making normal or supernormal profit.}

{n:The cost could also affect consumers. If publishers refuse to lower the price to P1, Amazon may increase the price and pass on to consumers. Due to imperfect information and high search costs, consumers may not be aware of cheaper substitute and paid a high price, transfering consumer surplus to Amazon's producer surplus.} {n:Also, in the long run if most of the publisher exit the market due to the unbearable cost as AC > P1, there would be less choice left for consumer which decreases consumer welfare.}

{x5:However, if the publishers agree to set the price at P1, the MC for Amazon decreases from MC1 to MC2 as the cost of every extra book paid decreases.} {n:Amazon may now charge at lower price of P2 with Q2 as the supernormal profit will be greater than charging P1 with Q1. Lower price increases consumer surplus.} {e:The supernormal profit can be allocated to R&D achieving dynamic efficiency e.g. improving service with shorter delivery time which increases consumer welfare.}

{x6:Overall, the extent of cost depends on time.} {e:In my opinion, in short run, publisher may suffer if it doesn't have equal bargaining power as Amazon, but, in long run, it may find alternative retailers which decreases the cost. For consumers, may enjoy some benefit of lower price in short run, but, in long run, if most publisher exit the market, choices for consumer may decrease.}""",
 earned=[("K","Applies monopsony theory directly to Amazon and publishers."),
         ("A","Uses the stem well: delivery delays, price rises and steering are all linked to what happens to the publisher."),
         ("N","Developed chains on supplier profitability, consumer search costs and long-run choice."),
         ("E","Sophisticated counter-points: alternative retailers such as Waterstones, bilateral monopoly with a large publisher, short run versus long run, and the benefit to consumers.")],
 missed=["The monopsony condition is MCI = MRP. \"MC = D\" mixes the labels and makes the diagram hard to credit.",
         "Whose satisfaction, and whose brand image? The steps from delay to lower demand are missing, so the chain cannot be followed.",
         "Four ideas joined by commas: sales fall, revenue falls, less than normal profit, exit. Each needs its own link, in order.",
         "Bilateral monopoly is a good idea, but the sentence asserts equal power and a price without showing why the price lands there.",
         "Switches to a seller's (monopoly) diagram, with new curves, without saying so. It is unclear whose marginal cost is falling.",
         "\"Depends on time\" is a caveat, not a judgement. It does not say which factor matters most."],
 omitted=["The conclusion repeats short-run and long-run points rather than weighing them against each other.",
          "The diagram labels and the equilibrium comparison are loose, so the model does not carry full credit."],
 her=['herMonopsony2', 'herCostfall'],
 dgnotes=[('ok', 'The monopsony diagram has the right shape, with Pe and Qe against P1 and Q1, and it is used in the first paragraph.'), ('miss', 'The curve above S = AC should be labelled MCI, and the text says ‘MC = D’. The equilibrium label and the words should match: MCI = MRP.'), ('miss', "The text says P1 is below the publisher's average cost, but there is no publisher's AC on the diagram to show it."), ('miss', "The second diagram switches to Amazon as a seller (AR, MR, MC1 to MC2). That can work, but the text needs to say it is now Amazon's selling market, or it looks like two models mixed.")],
 diagram="The same monopsony diagram as for the supermarket question, with the publisher's market: S = AC, MCI above S, D = MRP. Mark Pc, Qc where S meets D. Mark Q1 where MCI = MRP and read P1 off the S curve. State clearly that P1 is below AC for a publisher with high costs.",
 improved="""{k:A monopsony is a market in which one dominant buyer purchases from many sellers, which gives it the power to influence the price it pays.} {a:Amazon is the largest online book retailer, so publishers that want to reach online readers have few alternatives.} {n:Amazon is likely to buy where its marginal cost of buying equals the value of the books to it (MCI = MRP). This is a lower quantity than in a competitive market, and it pays only the price on the supply curve at that quantity, P1, which is below the competitive price.}

[[dg:mono2]]

{n:If P1 is below a publisher's average cost, the publisher earns less than normal profit. Amazon can also punish a publisher that refuses its terms. The stem says it may delay delivery, raise prices or steer customers to other publishers.} {n:Each of these cuts the number of that publisher's books sold, so revenue falls further below cost, and the publisher may leave the market.}

{n:Consumers may bear costs too. If many publishers exit, there could be fewer titles and less variety, which could reduce consumer welfare in the long run. Consumers with imperfect information and high search costs may also not find cheaper alternatives if Amazon steers them away, and may pay more, which would transfer consumer surplus to Amazon.}

{e:However, the cost to publishers depends on how many other routes to readers exist. Physical shops such as Waterstones and other online sellers mean a publisher can sell elsewhere, which makes Amazon's threats less credible. A large publisher such as Penguin has bargaining power of its own, giving something closer to a bilateral monopoly, in which the price could settle between the monopsony price and the competitive price.}

{e:Consumers could also gain. Lower costs of buying books could be passed on as lower prices, which would raise consumer surplus, and supernormal profit could fund faster delivery and better service. This is more likely if online retailing is competitive.}

{e:Overall, the costs of Amazon's monopsony are likely to be greatest for smaller publishers that depend on Amazon for most of their sales, and are likely to be most serious in the long run if publisher exit reduces variety. The most significant factor is how easily a publisher can reach readers through other retailers, because this decides whether Amazon's threat of delay is credible. This outweighs the short-run price benefit to consumers, which lasts only while publishers can afford to keep supplying. The judgement would change if large publishers could bargain on equal terms.}""",
 changes=[("One model throughout: MCI = MRP, price read off the supply curve.","The monopsony equilibrium is stated correctly, so the diagram and the words agree and analysis marks are secure."),
          ("The retaliation chain runs in order: delay or steering, fewer sales, revenue below cost, exit.","Each link is one step, so the examiner can credit a fully developed chain (AO3)."),
          ("Each paragraph has one job: publishers, consumers, alternatives, consumer gains.","The essay keeps analysis and evaluation separate, with the evaluation attached to a specific link."),
          ("The bilateral monopoly point says where the price could settle and why.","A reasoned point earns more evaluation credit than an asserted one."),
          ("The conclusion names the most significant factor and says why it outweighs the short-run gain.","This is the justified overall judgement that the top evaluation band requires.")],
 band="20 to 22 / 25"),

dict(
 id="e3", tab="Rail track (12)", title="Is the rail network a natural monopoly?", cmd="Discuss", marks="12 marks",
 q="With reference to Extract A, paragraph 3, discuss whether the rail network can be considered to be a natural monopoly.",
 ctx="October 2020 Paper 1, 6(d). Paragraph 3 of Extract A describes the rail network of about 2,500 stations and 32,000 km of track, and the Transport Secretary's suggestion that the state Network Rail monopoly be removed so that companies can bid to build new lines.",
 score="8 / 12", split="Knowledge, application and analysis about 6 / 8, evaluation about 2 / 4",
 essay="""(d) {k:The rail network can be a natural monopoly as it can enjoy the cost advantage due the high sunk cost to enter and massive economy of scale} {x1:from bulk buying and the increase in technology}. {k:One single firm can supply the rail network system to whole UK at a low LRAC than more competing firms.} {a:Economy of scale is enjoyed because of large scale of production with high fixed cost of 2500 stations and 32,000 km of the rail, which is also the sunk cost for other firms to enter.} {n:As the LRAC is constantly decreasing, the MC of having one more passenger is negligible, having more passengers also helps spreading the fixed costs which further decreasing the LRAC.} {x2:As a result, dynamic efficiency is achieved, as the firm constantly producing at lower cost.}

However, {x3:the firm may experience diseconomy of scale and lose the cost advantage, making it not to be a natural monopoly.} Since as a nationalised natural monopoly, {e:the firm may rely on government subsidy. Without the pressure of competing with other firms, firm may have X-inefficiency which it's not operating at the lowest point of the LRAC curve.}

{e:Also, the Transport Secretary suggests that rail lines should be "bid to build", meaning the government is introducing competitions, rather than rely on one monopoly rail network firm.} {x4:While it could be a natural monopoly now, introducing more bidders would make the firms be oligopoly.}""",
 earned=[("K","States that one firm can supply the whole market at a lower LRAC than several firms, which is the core of a natural monopoly."),
         ("A","Uses the extract's 2,500 stations and 32,000 km of track as high fixed and sunk costs."),
         ("N","Good cost logic: LRAC falls, the marginal cost of an extra passenger is low and fixed costs are spread."),
         ("E","X-inefficiency without competitive pressure, and the \"bid to build\" proposal as a source of competition.")],
 missed=["Bulk buying and technology are general reasons for economies of scale. For rail track the reason is the huge fixed, sunk infrastructure, so the chain mixes reasons.",
         "Dynamic efficiency means investment and innovation over time. Producing at a lower cost is closer to productive efficiency.",
         "Diseconomies of scale are a valid point against (the mark scheme lists managerial slack), but here they are only asserted: say what causes them and what they do to LRAC, or the point earns little.",
         "Competition between bidders is competition for the market, not an oligopoly of rival track owners. The step to \"oligopoly\" is not explained."],
 omitted=["No clear definition up front, and no distinction between the track (the network, a likely natural monopoly) and the train operating companies, where competition is possible.",
          "No conclusion that weighs the two sides and answers \"can be considered\"."],
 her=[],
 dgnotes=[('miss', 'No diagram. The question does not demand one, but an LRAC diagram with demand cutting LRAC while it is still falling (the mark scheme shows one) makes the case quickly.')],
 diagram="An LRAC diagram for the network: LRAC falling continuously, with market demand (AR) cutting the LRAC curve while LRAC is still falling. Show the cost per passenger for one firm at Q, and the higher cost if two firms each supply half.",
 improved="""{k:A natural monopoly exists when one firm can supply the whole market at a lower average cost than two or more firms could, because economies of scale continue across the whole range of market demand.} {a:The rail network is a strong candidate. Extract A refers to about 2,500 stations and 32,000 km of track, which are very large fixed costs, and are also sunk, because track and stations cannot easily be sold for another use.}

{n:With such high fixed costs, long-run average cost is likely to fall over the whole range of market demand, because the fixed cost is spread over more passengers and the marginal cost of carrying one more is low. A second firm building a duplicate network would double the fixed cost without adding passengers, so average cost per passenger would be higher. One firm is therefore likely to be the lowest-cost way to provide the track.} {n:The high sunk cost is also a barrier to entry, so a new firm is unlikely to challenge the existing network owner.}

[[dg:nat]]

{n:This argument fits the track and stations better than train services. Paragraph 3 describes private companies bidding for contracts to run trains in a region, which shows that competition between train operators can take place on the same track.}

{e:However, the case is weaker if a single firm becomes X-inefficient. With state support and no rivals, it has little incentive to control costs, so actual average cost could be above the lowest possible level. The Transport Secretary's suggestion that companies bid to build new lines also shows that competition for the right to build may be possible, which challenges the view that only one firm is feasible. Diseconomies of scale could in theory push LRAC up at very large output, but this is less likely for fixed infrastructure.}

{e:Overall, the rail track network is likely to be a natural monopoly, because duplicating sunk infrastructure would raise average cost. The most significant factor is that the fixed costs are huge compared with the number of passengers any one firm could carry. The case is weaker for train operations and for new lines, where bidding is possible.}""",
 changes=[("The definition comes first and uses the words \"lower average cost than two or more firms\".","Clear knowledge at the start gives the examiner the test the rest of the answer is measured against."),
          ("The reason for falling LRAC is the fixed, sunk infrastructure, not bulk buying.","Chain of reasoning is accurate and tied to the extract, so application and analysis both score."),
          ("Track (the network) is separated from train operators.","This is the distinction the extract invites, and it turns \"it depends\" into a specific point."),
          ("Her X-inefficiency, bidding and diseconomies points already evaluate. Each is now tied to the link it tests.","A counter-argument that says what it does to the natural monopoly case is worth more than one that is only stated."),
          ("The last paragraph gives a verdict (likely for track), names the most significant factor, and says where it is weaker.","The question asks whether it \"can be considered\" a natural monopoly, and a conclusion answers it directly.")],
 band="10 to 12 / 12"),

dict(
 id="e4", tab="Rail fares (15)", title="Price discrimination and rail passengers", cmd="Discuss", marks="15 marks",
 q="Discuss the likely benefits of price discrimination to rail passengers. Use a diagram to support your answer.",
 ctx="October 2020 Paper 1, 6(e). Figure 3 shows the price of a single off-peak journey from Edinburgh to Leeds: £105.30 for an adult and £69.50 with a Young Persons (16 to 25) Railcard.",
 score="10 / 15", split="Knowledge, application and analysis about 7 / 9, evaluation about 3 / 6",
 essay="""{k:Third-degree price discrimination is when a firm charges different prices to different group of consumer with different elasticity of demand.} {n:The benefit of it is significant to consumers with elastic demand of a gain in consumer surplus.} {a:Young person is charged} £69.5 {a:for a railcard compare to adult. As people in 16-25 are still in school or just start working with low disposable income, leading to more elastic PED,} {n:shallow AR and MR. They can gain consumer surplus because they are charged lower than OE, the uniform price where MR=AC=MC at market (C).}

{n:Also, 3rd price discrimination can benefit passenger as there are greater retained profit from market A and market B than market C, meaning the firms can reinvest and increase spending on R&D to increase the quality of train service over time} {x1:achieving dynamic efficiency and shifting LRAC downward.}

{e:However, the benefit only apply to the group of consumer with elastic demand. For the market of adult, they are paying the price of OG (£105.3) which is much greater than OE, the uniform price. Therefore, they are facing a great lost of consumer surplus, much more than the consumer surplus gained by market (B). Having inelastic demand, as train service is a necessity for them to go to work.}

{e:In addition, the cost of} {x2:£69.5} {e:of the railcard may outweigh the true benefit young people can gain from it due to service quality and ticket restriction. UK's trains are often overcrowding and always get cancelled which reduce the marginal utility gain from it. Young people may look for substitute service like buses instead.}""",
 earned=[("K","Defines third-degree price discrimination through different price elasticity of demand."),
         ("A","Uses Figure 3: £105.30 for adults and the 16 to 25 fare, with low income and more elastic demand for young people."),
         ("N","Good chain: lower price for the elastic group raises consumer surplus, and extra profit may be reinvested in R&D."),
         ("E","Practical evaluation: adults lose consumer surplus, overcrowding, cancellations, ticket restrictions and buses as a substitute.")],
 missed=[
         "The analysis ends on the firm (dynamic efficiency, LRAC) instead of on passenger outcomes such as lower future fares, better reliability or more capacity.",
         "\"The cost of £69.5 of the railcard\" treats the fare as the cost of the railcard. £69.50 is the price of the journey with a Railcard, so it should be described that way."],
 omitted=["The diagram needs the two sub-markets and the total market labelled, with MC = MR shown in each sub-market, so that the examiner can follow each price.",
          "There is no overall judgement on whether benefits to young passengers outweigh the losses to adults.",
          "She says adults lose much more than young people gain, but does not support this with the diagram areas or the number of passengers in each group."],
 her=['pd'],
 dgnotes=[('ok', 'Three panels (adults, young persons and the combined market) with AR, MR and MC = AC in each, and the profit areas marked. The mark scheme requires a diagram like this for Level 3.'), ('ok', 'Prices are linked to Figure 3 (G is the £105.30 adult fare), which is good application.'), ('miss', 'MC = MR is not marked with a dot in each panel, and the lines up to AR are faint, so it is hard to see where each price comes from.'), ('miss', 'The text uses OE, OG and OH, but the prices are hard to tell apart across the three panels. Label each price on its own axis.')],
 diagram="Three panels side by side. Market A (adults): steep AR and MR, MC = AC horizontal, profit-maximising quantity R where MC = MR, price OG read off AR. Market B (young persons): flatter AR and MR, quantity S, price OH. Market C (total, AR and MR summed): quantity T, uniform price OE. Label every axis and shade the profit in each market.",
 improved="""{k:Third-degree price discrimination means charging different prices to different groups of consumers for the same product, when the groups have different price elasticity of demand and the firm can stop resale.} {a:Figure 3 shows an adult single costing £105.30 and a 16 to 25 Railcard fare costing £69.50. Young people have lower incomes, so their demand is likely to be more price elastic than that of adult commuters, whose demand is likely to be inelastic because they need to travel to work.}

{n:In the diagram the firm sets MC = MR separately in each sub-market. Adults have a steep AR and MR, so the profit-maximising price (OG) is high. Young people have a flatter AR and MR, so the price (OH) is lower. A lower fare for the elastic group raises their quantity demanded, and their consumer surplus rises because they pay less than they would at a single uniform price (OE).}

[[dg:pd]]

{n:Young passengers who could not afford to travel at the higher price may now be able to, so more of them have access to rail. The extra profit from charging two prices, compared with one uniform price, may also be reinvested in more services, extra capacity or better reliability, which could benefit all passengers over time.}

{e:However, the benefits are not shared equally. Adult passengers pay £105.30, which is more than the uniform price, so they lose consumer surplus, and because they cannot easily switch if they need to travel for work, the loss could be larger than the gain to young passengers. The gain to young people is also reduced if trains are overcrowded or cancelled and if ticket restrictions apply, and some may use buses instead.}

{e:The benefit to passengers also depends on what happens to the extra profit. If it is reinvested in services, passengers are likely to gain, but if it goes to shareholders, they may not.}

{e:Overall, price discrimination is likely to benefit young passengers more than passengers as a whole. The most significant factor is how the extra profit is used: if it is reinvested in service quality, all passengers may gain, but if it is not, adult passengers are likely to lose more than young passengers gain.}""",
 changes=[("The diagram is described step by step (MC = MR in each sub-market, prices OG, OH and OE).","Using the labels in the words turns the diagram into analysis, which earns application and analysis marks."),
          ("Retained profit is linked to passenger outcomes (services, capacity, reliability).","The question asks about benefits to passengers, so each chain must end there."),
          ("The fare is stated as £69.50 and compared with £105.30.","Accurate figures show data was read from the source, which is application."),
          ("The evaluation tests two links: who loses (adults), and what happens to the profit.","Her points on adult losses and service quality are kept. What happens to the profit adds a condition that the judgement can rest on."),
          ("The conclusion says who benefits more and what it depends on.","This is the decisive answer the evaluation marks look for.")],
 band="13 to 15 / 15"),

dict(
 id="e5", tab="Apple (25)", title="Apple and the consumer interest", cmd="Evaluate", marks="25 marks",
 q="In July 2016 Apple's share of the UK market for smartphones was 38%. Evaluate whether such a high market share for one company is in the consumer interest. Use appropriate diagrammatic analysis in your answer.",
 ctx="June 2018 Paper 1, Q8. There is no extract; the answer relies on the 38% figure and the student's own knowledge of the market.",
 score="17 / 25", split="Knowledge, application and analysis about 12 / 16, evaluation about 5 / 9",
 essay="""{k:Apple has 38% of market share which is a legal monopoly.} {n:It can benefit to consumer because of Apple's large scale of production, it could exploit economies of scale, e.g. bulk-buying components e.g. chips, spreading fixed cost of producing iphones. Therefore, there would be a downward movement along the LRAC curve. As the cost of production decreases, Apple may price their iphone lower, as a result, consumer surplus increases.} {n:As the costs decrease due to economies of scale, Apple can earn the supernormal profit of (ABCD). The retained profit can be invested on R&D and innovation, e.g. LRAC shift downwards, achieving dynamic efficiency,} {a:e.g. upgrading iphone 17 pro camera and innovating new products like Apple Vision.} It increases consumer utility and satisfaction.

{e:However, this potential interest depends on the assumption that Apple channels the supernormal profit into R&D. Apple could raise the CEO's salaries or paying higher dividends to shareholders. Even when LRAC falls, Apple may choose to maintain its luxury branding rather than decreasing the price for consumer.} {x1:Additionally, Apple as a monopolist, it drives out many phone producers which actually decreasing consumer choice and utility.}

{n:Since Apple have 38% of market share and huge demand, it can easily have the data of consumer's PED which enable it to group the consumer and practise 3rd degree price discrimination. Consumer group with more elastic demand will be benefited e.g. aged 16-25, high responsiveness to the change in price due to less income.}

{n:For consumers with elastic demand, they are charged with price OH which is lower than OE, the uniform price, could be due to student discount. They increase their consumer surplus, even consumer with lower income or a student can enjoy the service of Apple products.}

{e:However, the benefit only apply to the consumer group with elastic demand. The main consumer of Apple products could actually the group with inelastic demand, as they may have more stable monthly salary, meaning the proportion of the cost of an iphone is small to their income. They are charged with price OG which is much higher then OE, resulting a great lost in consumer surplus transferred to producer surplus, as OG>MC causing allocative inefficiency, severity a deadweight loss.}

Overall, {e:whether a high market share firm can benefit the consumer depends on how the company uses its supernormal profit and the consumer's PED.} {x2:In my opinion, benefit outweighs cost as Apple is more likely to use the retained profit for R&D to attract even more consumer. Therefore, its market share can grow to 40% to be a dominant monopoly.}""",
 earned=[("K","Correctly calls a 38% share a legal monopoly: in UK competition terms a share above 25% counts as monopoly power (the mark scheme credits this)."),
         ("K","Economies of scale, LRAC, supernormal profit and dynamic efficiency are defined and used correctly."),
         ("A","Applied to Apple: bulk buying chips, camera upgrades, new products such as Apple Vision."),
         ("N","Strong chains from scale to lower cost to lower price to consumer surplus, and from profit to R&D to innovation. Price discrimination and deadweight loss are linked in well."),
         ("E","Questions whether profit goes to R&D, dividends or executive pay, notes luxury pricing, and shows the group with inelastic demand loses."),
         ("E","The conclusion says the answer depends on how the supernormal profit is used and on price elasticity of demand.")],
 missed=["Asserts that Apple drives out producers without a chain, and ignores competition from Samsung and other Android makers, which is the main check on Apple's power.",
         "The conclusion says benefit outweighs cost, but does not weigh it against the loss to the inelastic group the answer has just described, and ends on market share growth rather than on consumers."],
 omitted=["Diagrams need to be self-contained and fully labelled, with one for each analytical point, rather than relying on labels across pages.",
          "No analysis of how competition affects the outcome: if rivals can compete, supernormal profit and high prices are more limited.",
          "The conclusion names two conditions but does not follow them through: what the verdict would be if profit went to dividends, or if most buyers have inelastic demand."],
 her=['herMonopolyApple', 'pd'],
 dgnotes=[('ok', 'A monopoly diagram with MC, LRAC, AR and MR, and the supernormal profit area (ABCD) referred to in the text.'), ('ok', 'A three-panel price discrimination diagram (adults, aged 16 to 25, total market) supports that paragraph.'), ('miss', 'The monopoly diagram is very small and LRAC and MC cross in a crowded area, so the profit-maximising point is hard to see. Draw it larger and mark MC = MR with a dot.'), ('miss', 'The gap between price and MC (the allocative inefficiency the evaluation relies on) is not shown.'), ('miss', 'The price discrimination diagram is on the next page, so the reader has to turn back to match it to the text.')],
 diagram="Two diagrams. (1) Economies of scale: a falling LRAC with a movement down it, labelled with output and unit cost. (2) Monopoly profit: AR, MR, MC and AC, with Q at MC = MR, price read off AR, supernormal profit shaded, and the P above MC gap marked as the allocative inefficiency. Draw a third diagram for third-degree price discrimination only if time allows.",
 improved="""{k:A share of 38% makes Apple a legal monopoly in UK terms, because the competition authorities treat a share above 25% as monopoly power. It is not a pure monopoly, since rivals hold the other 62%.} {a:The question is therefore whether a firm with this much market power and a strong brand serves consumers well.}

{a:Apple builds very large numbers of phones and buys chips and screens in bulk.} {n:Bulk buying earns discounts, so cost per unit falls, and spreading fixed costs such as design and R&D over more phones lowers average cost further. This is a movement down its LRAC curve. If Apple passes some of the saving on as lower prices, consumer surplus may rise.}

[[dg:lrac]]

{n:Market power also allows supernormal profit, shown by the gap between price and AC at the profit-maximising output where MC = MR. If it is reinvested in R&D, better cameras and new products could be developed, which is dynamic efficiency and may shift LRAC down. This could improve consumer choice and utility.}

[[dg:monopoly]]

{n:With data on its customers, Apple could practise third-degree price discrimination, such as student discounts. Groups with more elastic demand pay a lower price, so their consumer surplus may rise.}

[[dg:pd]]

{e:However, these benefits depend on how Apple uses its position. Supernormal profit could go to dividends and executive pay rather than R&D, and Apple could keep the cost savings as profit because its luxury branding lets it hold prices high. At a price above MC the outcome is allocatively inefficient, and there is a deadweight loss. Customers with inelastic demand, who may be the main buyers, pay the higher price and lose consumer surplus.}

{e:Competition limits these risks. Samsung and other Android makers sell close substitutes, so a price rise could send customers elsewhere, which makes it more likely that Apple passes on savings and keeps innovating. With 38% of the market, 62% is held by rivals. If rivals left the market, this pressure would fall.}

{e:Overall, a 38% share is more likely to be in the consumer interest than against it while strong rivals remain, because scale economies and the pressure to innovate can benefit consumers, and competition limits the risk of high prices. The most significant factor is the strength of competition from rivals such as Samsung, as this decides whether profits are reinvested or kept. The judgement would change if Apple's share grew towards dominance and rivals could no longer compete.}""",
 changes=[("The 25% threshold is stated, so \"legal monopoly\" is explained rather than just named.","The mark scheme credits using the 38% against the 25% definition, so explaining the term turns a label into knowledge and application."),
          ("Each analytical point is a short chain with a labelled diagram: scale economies, then profit and R&D.","The examiner can follow each point without searching across pages, which is how diagrams earn marks."),
          ("A competition paragraph is added (Samsung and Android).","This is the key evaluation of whether market power matters, so it raises both context and evaluation."),
          ("The inelastic group's loss is brought into the final judgement.","The conclusion has to weigh what the answer found, not ignore it."),
          ("The conclusion names the most significant factor and when the answer would change.","A nuanced, justified judgement is what the top evaluation band requires.")],
 band="21 to 23 / 25"),

dict(
 id="e6", tab="Coffee shops (15)", title="Is the coffee shop market contestable?", cmd="Discuss", marks="15 marks",
 q="With reference to the information provided, discuss whether the coffee shop market is contestable.",
 ctx="June 2022 Paper 1, 6(e). Extract A: UK coffee shop chains face slow growth and rising costs (including a 6.2% rise in the minimum wage for over-25s), consumers rank coffee quality above convenient location, independent shops run on profit as low as 2% of revenue, and Coca-Cola completed a £3.9 billion takeover of Costa Coffee. Extract B: Greggs plans to increase its coffee shop market share with better machines, Wi-Fi and seating.",
 score="10 / 15 (estimate)", split="Knowledge, application and analysis about 6 / 9, evaluation about 4 / 6. The mark scheme lets one side of the argument count as analysis and the other as evaluation. There was no marker feedback on this one, so this is my estimate.",
 essay="""{k:A contestable market is where there is a strong threat of potential entry, regardless of the actual number of firms. It has low barrier to entry and exit and sunk costs.} Coffee shop market can be a contestable market. {a:The start up cost and sunk costs are relatively low, new firms just need to purchase some equipment eg. coffee machine.} For example, {a:Greggs can easily enter the market} by investing on better coffee machines and adding seats. Low sunk costs make the barrier to enter low. Also, firms engage in hit and run competition due to low sunk cost, {x1:reducing the risk of hit and run entry.} {n:When existing firms earn supernormal profit at P1 with Q1, new firms will be attracted to join the market.} {x2:As supply increased, price falls to P2 with Q2, AR=AC, only earning normal profit,} {a:as "as low as 2%" of revenue.} Therefore, some firms may exit the market.

However, this market may not be fully contestable, following by Coca-Cola's £3.9B take over of Costa Coffee. {n:Firstly, its massive scale of production allows it to enjoy purchasing economies of scale. Its average cost to decreased significantly compare to smaller rivals, creating a higher cost barrier for new firms.} {x3:Secondly, it builds strong loyalty with advertisement, creating larger sunk cost.} {e:However, the significant of this barrier is limited as consumer placed coffee quality "over the brand size or degree of advertisment".} {x4:Also, contestable market assumes firms sell homogeneous goods, but Greggs sells differentiated good eg. vegan, gluten-free options, making new firms harder to entry with just selling normal coffee without "unique experience", leading demand to be more price inelastic as there is limited substitute goods and may not be willing to consume homogeneous coffee shop service. Therefore, other new firms can't attract consumers. As a result, hit and run competition can't be done, making the market less contestable.} {del:Moreover, Coca-Cola aims at "maximise long-term returns" by limiting price lower than P2, driving out other firms as small firms can't bear long-term lost. Also, rising wages for baristas due to shortage and increased of minimum wage by 6.2% increased sunk cost for new firms to join.}""",
 earned=[("A","Greggs moving into coffee by buying better machines and adding seats is good evidence of low entry costs (the mark scheme credits exactly this)."),
         ("K","A clear definition of a contestable market, including potential entry and low sunk costs."),
         ("A","Uses the extract: equipment as the main start-up cost, profit as low as 2% of revenue, and Coca-Cola's takeover of Costa."),
         ("N","A well-developed chain on purchasing economies of scale creating a cost barrier for new firms."),
         ("E","The \"not fully contestable\" side is evaluation: Costa under Coca-Cola has purchasing economies of scale that raise a cost barrier."),
         ("E","Notes that the extract puts quality ahead of brand, so the advertising barrier may be limited."),
         ("E","Differentiated products, such as those at Greggs, may make entry harder for a firm selling only ordinary coffee.")],
 missed=["Hit-and-run entry is made easier by low sunk costs, so low sunk costs raise, not reduce, the risk of it.",
         "\"Supply increased\" is a perfect-competition shift. In a contestable market it is the threat of entry that holds price near AC.",
         "A good point (advertising is a sunk cost that creates loyalty) but it is a single sentence, with no step from loyalty to why a new entrant would struggle.",
         "Three further arguments (product differentiation, elasticity, hit and run) are packed in one paragraph, and the chain changes model without a new point."],
 omitted=["No conclusion at all: the question says \"discuss whether\", so the answer needs a judgement on how contestable the market is.",
          "The paragraph that was crossed out contained a useful point (Costa could cut prices to deter entry) that deserved a paragraph of its own.",
          "Rising wages are a running cost, not a sunk cost, so the crossed-out argument needed fixing anyway."],
 her=['herCoffee'],
 dgnotes=[('ok', 'AR, MR, MC and AC are drawn, with supernormal profit at P1 and Q1 labelled.'), ('ok', 'The move to normal profit (P2, Q2, where AR = AC) matches the text.'), ('miss', "AR stays in the same place while price falls from P1 to P2. In this model normal profit comes either from entry shifting each firm's AR left until it just touches AC, or from limit pricing. Say which the diagram shows."), ('miss', 'P2 is where AR cuts AC, not where it just touches it, so it is not a profit-maximising point.')],
 diagram="An incumbent in the coffee shop market: AR, MR, MC and AC, with the profit-maximising price above AC and supernormal profit shaded. Then show price falling towards AC as the threat of entry grows, with only normal profit where AR = AC. Label each curve and each equilibrium.",
 improved="""{k:A contestable market has low barriers to entry and exit and low sunk costs, so the threat of entry can hold price close to average cost even when there are few firms.} {a:The start-up cost of a coffee shop is mainly equipment and a lease, and Extract A says independent shops keep appearing as new chains arrive. Greggs is already a food-to-go chain and Extract B describes it moving into coffee by upgrading its machines and seating, which suggests firms can move into the market at low cost.}

{n:If existing firms earned supernormal profit, new firms would be attracted. Entry would push price back towards AC, so incumbents may keep price low to avoid attracting entrants. Extract A reports independent profit as low as 2% of revenue, which is consistent with this.}

[[dg:contest]]

{n:However, Coca-Cola's takeover of Costa may make the market less contestable. A very large owner can buy beans and equipment in bulk, so its average cost per cup falls. A new entrant buys in smaller amounts, so its average cost is higher. The incumbent could set a price below the entrant's average cost and still cover its own, so a new entrant would expect losses and is less likely to enter.}

{e:This barrier may be weaker than it looks. Extract A says consumers rank coffee quality above convenient location, and a new shop that offers good coffee could win customers without matching Costa's price. That keeps some threat of entry.}

{e:Rising costs, such as the 6.2% rise in the minimum wage and higher rents, also make it harder for a new shop to earn normal profit. These are running costs, not sunk costs, so they reduce profitability but do not stop a firm leaving, and so have a smaller effect on contestability.}

{e:Overall, the coffee shop market is likely to be reasonably contestable, because start-up costs are low and customers choose on quality, so a good new entrant could win customers. The most significant factor is how low the sunk costs are, because that decides whether entry is a real threat. Coca-Cola's scale makes entry harder, but this is likely to be outweighed by consumers' preference for quality. The judgement would change if Costa's owner used price cuts to drive new entrants out.}""",
 changes=[("Greggs' move into coffee is explained: it only needed better machines and seating, which are low, recoverable costs.","The mark scheme credits Greggs as evidence of contestability, and explaining why entry was easy turns an example into analysis."),
          ("One argument, fully developed: economies of scale, then the cost barrier, then entry deterred.","One developed chain scores more than several undeveloped arguments."),
          ("Her other side of the argument is kept, and the quality-over-brand test gets a paragraph of its own.","Evaluation attached to a specific link, with evidence from the extract, scores AO4 marks."),
          ("Rising wages are treated as running costs, not sunk costs.","Correct economic terms keep the analysis accurate."),
          ("A conclusion is added that gives a view, names the most significant factor and says what would change it.","The question asks whether the market is contestable, and only a conclusion answers it. This is where the missing evaluation marks come from.")],
 band="12 to 14 / 15"),
dict(
 id="e7", tab="Fragrance (25)", title="Contestability of the fragrance industry", cmd="Evaluate", marks="25 marks",
 q="Evaluate the level of contestability in the fragrance industry or another industry of your choice.",
 ctx="June 2024 Paper 1, Q8. The stem says Bytedance, which owns TikTok, has launched its own fragrance, Emotif, and has already entered food and drink markets.",
 score="16 / 25 (estimate)", split="Knowledge, application and analysis about 10 / 16, evaluation about 6 / 9 (top of Level 2). There was no marker feedback on this one, so this is my estimate.",
 essay="""{x1:A contestable market is where there is freedom to entry to fragrance industry and the cost of entry and exiting is low.} {a:For Bytedance, the cost of entry to the fragrance industry is relatively low in China, making it more contestable because "Emotif" can be sold through platform like TikTok, reducing cost for renting a physical store. Also, it doesn't to build its own factory and hire perfumer to develop its products. It could contract out to specialist companies, who have formulated scent, bottle which keeps the cost of entry low.}

{e:However, the fragrance market could be less contestable due to brand loyalty of consumer to other global brand e.g. Jo Malone as it is a luxury good with unique layering of scents, which could not be done by just contracting out to have formulated scent. For Bytedance to attract consumers, they need to invest on R&D to make the scent more differentiated. This hugely increased the sunk cost as there's uncertainty if the investment can be 'recovered' which increases the barrier to entry higher.}

{n:The fragrance market can be contestible as Jo Malone charges high price for each bottle of perfume and the retail price is greater than AC at P1, attracting new entrant to join e.g. Bytedance because of the supernormal profit (P1P2AB). For incumbents, to deter competition, they may do seasonal promotion, lowering the price closer to the AC at nearly P2, at the same time not lowering the brand image by too much.} {x2:(Bytedance could do hit and run competition to capture some of the profit from other brands.)} {x3:(As P is closer to AC, productive efficiency can be achieved, which is a result of a contestable market)}

However, {x4:it's really unlikely that brands like Jo Malone would decrease the price equal MC.} {a:It is under the company Estée Lauder which has great market share.} {x5:This makes the fragrance company less contestable.} {n:It can input factor of production (raw material) in bulks, enjoying purchasing economies of scale, having cost advantage and LRAC will fall. Small, niche perfume brand may not be easy to enter as the AC is not as low. Therefore, barrier of entry increases.}

{e:Overall, the contestability of fragrance highly depend on consumer loyalty, access to online platform and the cost of entry and leave.} In my opinion, the contestability of the fragrance industry is low because {x6:consumer may value the quality more, formulated scent may decrease the cost of entry but it may not attract consumer as it doesn't provide unique experience. Making the barrier to entry high and potentially high sunk cost for R&D.}""",
 earned=[("A","Strong use of the stem: TikTok as a sales channel instead of shops, and contracting out production to specialist scent and bottle makers."),
         ("A","Real brands used well: Jo Malone as a luxury incumbent owned by Estée Lauder."),
         ("N","Good chains: R&D spending is a sunk cost that raises the risk of entry; bulk buying lowers LRAC and gives incumbents a cost advantage."),
         ("N","Limit pricing is linked to the diagram: price lowered from P1 towards AC (P2) to deter entry."),
         ("E","First \"However\": brand loyalty and sunk R&D spending challenge the case that entry is cheap."),
         ("E","Second \"However\": Estée Lauder's economies of scale challenge the case that incumbents face a real threat of entry."),
         ("E","A clear verdict in the conclusion (contestability is low).")],
 missed=["The definition matches the mark scheme's starting point (freedom of entry and exit), but leaves out that the number of firms does not matter and that the threat of entry changes how incumbents behave. The rest of the essay relies on that idea, so it belongs in the first sentence.",
         "Hit-and-run entry contradicts the paragraph before, which says Bytedance would face high sunk R&D costs. Hit and run is only possible if sunk costs are low.",
         "P close to AC means normal profit. Productive efficiency needs output at the lowest point of AC, which her flat MC = AC line cannot show, so the claim is asserted rather than shown.",
         "The contestability argument is about price falling to AC (normal profit). On her diagram MC = AC, so the two coincide, but naming AC keeps the chain on the point being made.",
         "Market share on its own does not reduce contestability. The reason is the cost advantage, which comes in the next sentence, so the claim comes before its cause.",
         "The conclusion crams three reasons into one long sentence and does not say which one matters most, or why it outweighs the low entry costs from the first paragraph."],
 omitted=["Advertising and brand-building, the biggest sunk cost in luxury fragrance, is not named as a barrier.",
          "The diagram is on the back page and is not referred to by its labels until the third paragraph. Label AC and the profit area and refer to them where they are used.",
          "No distinction between parts of the market (luxury versus mass market), which would turn \"it depends\" into a specific judgement.",
          "The stem point that Bytedance has already entered food and drink is not used."],
 her=['herFrag'],
 dgnotes=[('ok', 'A clear diagram: AR, MR and MC = AC, with P1 at point A on AR above Q1, where MR = MC at point B.'), ('ok', 'The fall from P1 to P2 and Q1 to Q2 shows limit pricing towards AC, and the text refers to the profit area P1P2AB.'), ('miss', 'The supernormal profit area (P1, A, B, P2) is not shaded or labelled on the diagram, only named in the text.'), ('miss', 'It is drawn on the back page and referred to only once, so it does not support the later paragraphs.'), ('miss', 'With MC = AC as one flat line, P2 is both AC and MC, so the diagram cannot separate normal profit (P = AC) from allocative efficiency (P = MC) or productive efficiency (lowest AC).')],
 diagram="Two diagrams. (1) A contestable market: AR, MR and MC = AC, with an incumbent's profit-maximising price P1 above AC and supernormal profit shaded, then price P2 = AC under the threat of entry. (2) Economies of scale: LRAC falling, with a large group at a lower cost per bottle than a small niche brand.",
 improved="""{k:A contestable market is one where barriers to entry and exit are low and sunk costs are small, so the threat of entry can keep incumbents' prices close to average cost, whatever the number of firms.}

{a:Bytedance can sell its fragrance, Emotif, directly through TikTok, so it does not need to rent shops.} {n:It can also contract out production to specialist firms that already formulate scents and make bottles. It therefore does not need to build a factory or employ its own perfumers. Most of its entry costs can be stopped if it leaves, so few of them are sunk. If Emotif fails, Bytedance can leave without losing much.} {a:The stem says Bytedance has already entered food and drink, which suggests a firm with its own sales platform can move between consumer markets quickly.}

{n:Established brands such as Jo Malone charge high prices, so price is above average cost and they earn supernormal profit. That profit attracts entrants such as Bytedance. To reduce the incentive to enter, incumbents may lower prices towards average cost, for example through seasonal promotions. Price then moves towards AC and supernormal profit falls. This is the outcome a contestable market predicts.}

[[dg:contestF]]

{n:However, the fragrance market may be less contestable than this suggests. Buyers of luxury fragrance are often loyal to established brands. To win them over, an entrant would need to spend heavily on advertising and product development. That spending cannot be recovered if the entrant leaves, so it is a sunk cost. High sunk costs make entry riskier, so the threat of entry is weaker.}

{a:Jo Malone is owned by Estée Lauder, one of the largest beauty groups.} {n:A large group can buy raw materials and packaging in bulk, so its average cost per bottle is lower. A small niche brand buys in smaller amounts, so its average cost is higher. The incumbent can price below the entrant's average cost and still cover its own. Entry is therefore less attractive.}

[[dg:lracF]]

{e:How strong these barriers are depends on the entrant. Bytedance already reaches millions of users and holds data on them, so its cost of building a brand is lower than a small independent brand's, and brand loyalty is less of a barrier for it. Hit-and-run entry is still unlikely, because once an entrant has spent on building a brand it cannot leave without losing that spending.}

{e:Overall, the fragrance industry is likely to have low contestability at the luxury end and higher contestability in the mass market. The most significant factor is the sunk cost of building a brand, because luxury buyers pay for the brand and the experience rather than the scent alone. This outweighs the low cost of contracting out production. The judgement would change if social-media selling keeps reducing the cost of reaching consumers, which would make entry easier for firms like Bytedance.}""",
 changes=[("The definition includes low sunk costs and the threat of entry, not just \"freedom to enter\".","The rest of the essay is measured against the definition, so precise knowledge at the start supports every later chain."),
          ("Hit and run is used only where sunk costs are low, and evaluated where they are high.","The answer no longer contradicts itself, so both the analysis and the evaluation can be credited."),
          ("Price moves towards AC (normal profit), not MC, and the productive efficiency claim is removed.","The chain stays on one benchmark, so it reaches its target without drifting into a different model."),
          ("Advertising and brand-building are named as the main sunk cost.","This is the key barrier in luxury fragrance, so it adds strong application and analysis."),
          ("Each barrier has its own paragraph and diagram, then the evaluation tests who the entrant is.","Evaluation tied to a specific link (the size of sunk costs for different entrants) earns AO4 marks."),
          ("The conclusion splits luxury from mass market and names the most significant factor.","A justified, weighed judgement is what separates the top evaluation band from the middle.")],
 band="20 to 22 / 25"),
dict(
 id="e8", tab="High street (12)", title="Price and non-price competition on the high street", cmd="Discuss", marks="12 marks",
 q="Discuss how firms on the high street could use price and non-price competition to increase the value of their sales.",
 ctx="School homework, question 2(c), paraphrased from the feedback. The context was high street firms in an oligopoly competing with online retailers such as Amazon and eBay, with house prices given as data.",
 score="6 / 12 (estimate)", split="Knowledge, application and analysis about 4 / 8, evaluation about 2 / 4. Based on the school feedback, which said the analysis style was good but the chains did not answer the question.",
 essay="""{k:In an oligopoly market, firms sell differentiated products with non-price competition.} {a:For firms on the high street to increase the value of sales and compete with online retailers like Amazon and Ebay, firms need to sell differentiated product, instead of selling just physical goods which can be homogenous goods, they can offer services that involve brand story and irreplicable experience. e.g. Betty's in the North Yorkshire. It only has a few branches around York and Harrogate, having rich history and famous for selling traditional British afternoon tea} {x1:which can't be replaced by other competitors as they offer "more diverse, family-run, local and personalised service".}

However, {x2:the assumption of selling differentiated products can increase value of sale ignores the consumer confidence. Before 2020, the house prices may dropped more than 15%. Consumer's wealth shrinks as rental income decreased causing negative wealth effect.} They decreased spending on luxury good e.g. expensive afternoon teas which has {x3:positive elastic YED}. Therefore even firms on the high street sell differentiated good, their value of sale may still not increase. {e:However, personalised experience like Betty's may have inelastic demand due to "highly brand-loyal consumer", demand could be unresponsive to the change in price and income.}

For price competition, {x4:high street firms can use predatory pricing to compete with the chain stores in shopping center.} {n:Since high streets stores are mainly family-run business, it is easier for them to decrease AVC. Because family members operate without labour contract, their wages is variable cost and not sticky which could be compressed to a very low cost.} The owner can finance money to the business from the rental income if they are landlords. From 2020, the house price increased to nearly 15%, meaning the rental price also increased as they have {x5:positive XED}. On the other hand, chain stores in the shopping mall are less flexible on changing the variable cost. {n:As the price of firms on high street is low, attracting consumer, quantity demanded increase, which can lead to an increase in value of sales as R = P×Q,} in long run when competitor is driven out.

However, {x6:predatory pricing acts as a distortion of price signal, causing excess demand and allocatively inefficient as the price is set below the equilibrium point of supply demand when the price is charged lower than the TVC.} Predatory pricing may give the wrong incentive price signal to other supplier which stopping them to produce since the price is lower than it actually is.

{e:However, predatory pricing is short term,} {x7:once the house price drops, the rental price also drop which may not able to finance the business, then the firms need to charge the price greater than AVC. Therefore, the time period maybe too short to affect the market equilibrium.}""",
 earned=[("K","Links oligopoly to differentiated products and non-price competition."),
         ("A","A strong real example: Betty's tea rooms, with their history, few branches and personalised service, against online retailers like Amazon and eBay."),
         ("N","Uses value of sales = P × Q to link a lower price and higher quantity to revenue."),
         ("E","Brand loyalty may make demand inelastic, and predatory pricing can only be short term.")],
 missed=["The paragraph ends on the example. It never says how differentiation raises the value of sales (a higher price, more customers, or both), so it does not answer the question.",
         "A jump to macroeconomics (house prices, rental income, the wealth effect). These are not about how a high street firm competes, so the micro chain is lost.",
         "A luxury good has income elastic demand (YED above 1). \"Positive elastic YED\" mixes the terms.",
         "Predatory pricing is usually used by large dominant firms to drive out smaller rivals. Small family-run shops rarely have the reserves for it, so the argument is backwards.",
         "XED measures how demand for one good responds to the price of another. House prices and rents moving together is not cross elasticity.",
         "Excess demand and \"below the equilibrium of supply and demand\" describe a price control, not a firm's pricing. The shut-down benchmark is AVC, not TVC.",
         "Returns to house prices and ends on \"market equilibrium\", not on the value of the firm's sales."],
 omitted=["No conclusion saying whether price or non-price competition is more likely to raise the value of sales.",
          "No mention of how rivals respond. In an oligopoly a price cut is likely to be matched (a price war), which is the key evaluation of price competition.",
          "Price competition options a small firm could realistically use (promotions, loyalty schemes, matching online prices on key items) are missing."],
 her=[],
 dgnotes=[("miss","No diagram. A kinked demand curve would show why a price cut by one oligopolist is likely to be matched, which is the central evaluation of price competition.")],
 diagram="A kinked demand curve. Price on the vertical axis, quantity on the horizontal. AR is elastic above the current price P* and inelastic below it, with a kink at P* and Q*. MR has a vertical gap at Q*, and MC passes through the gap.",
 improved="""{k:In an oligopoly, firms on the high street can compete through price or through non-price methods such as differentiation, and the value of sales is price multiplied by quantity (P × Q).}

{a:Non-price competition suits independent high street firms. Betty's tea rooms rely on their history, a small number of branches and personal, family-run service, which an online retailer such as Amazon cannot copy.} {n:Because the experience is hard to copy, customers have fewer close substitutes. Their demand becomes more price inelastic, and brand loyalty grows. The firm can then charge a higher price without losing many customers. Price rises by more than quantity falls, so the value of sales (P × Q) increases.}

{n:Price competition is harder for small firms in an oligopoly. If one firm cuts its price to win customers, rivals are likely to match the cut, because they would lose sales if they did not.}

[[dg:kinked]]

{n:Once the cut is matched, each firm sells only a little more at a lower price, so the value of sales may barely rise or may fall. Above the current price demand is elastic, so a price rise would lose many customers, while below it demand is inelastic, so a price cut gains few. This is why prices in an oligopoly tend to be stable.}

{e:However, price competition can still work for a high street firm if it is targeted. Promotions on a few key items, or loyalty cards, can attract customers without starting a full price war, and small family-run firms may have flexible costs that let them do this. Large chains usually have more money to survive a price war, so a small firm that relies on cutting price across the board is likely to lose.}

{e:Overall, non-price competition is more likely to raise the value of sales for high street firms, because it makes demand less price elastic and lets them charge more, while price cuts are likely to be matched. The most significant factor is how hard the firm's product is to copy: the more unique the experience, the more it can charge. The judgement would be weaker in a recession, when falling incomes reduce spending on luxuries such as afternoon tea.}""",
 changes=[("Each paragraph ends on the value of sales (P × Q).","The question asks how sales value rises, so each chain has to finish there to be credited as analysis."),
          ("The house-price and wealth-effect material is cut, and income is mentioned once, in the conclusion.","Staying in the micro model keeps the chain tight. Macro tangents earn nothing here."),
          ("Predatory pricing is replaced by price cuts being matched in an oligopoly (kinked demand curve).","This is the correct model for small firms in an oligopoly, and the diagram supports it."),
          ("Terms are used precisely: income elastic demand for luxuries, AVC rather than TVC.","Accurate terminology avoids losing knowledge marks."),
          ("The conclusion compares price and non-price competition and names the most significant factor.","A judgement that weighs the two strategies earns the evaluation marks.")],
 band="10 to 12 / 12"),
dict(
 id="e9", tab="Labour supply (25)", title="Factors influencing the supply of labour", cmd="Evaluate", marks="25 marks",
 q="Evaluate the factors that might influence the supply of labour in an occupation of your choice.",
 ctx="June 2022 Paper 1, Q8. The stem says some UK occupations face large labour shortages, with hard-to-fill vacancies for qualified chefs, software engineers, construction workers and nurses. She chose software engineers.",
 score="17 / 25 (estimate)", split="Knowledge, application and analysis about 11 / 16, evaluation about 6 / 9 (top of Level 2). Estimated against the June 2022 mark scheme.",
 essay="""{a:The difficulty of getting the qualification for labour to be a software engineers is high, as a long time training of advance knowlegde of maths and computer science, which makes the barrier to entry be a software engineers high.} {n:The long time and high skill training makes the supply of software engineers inelastic. Even a large increase MRP (MRP1 to MRP2) resulting large increase in wage from W1 to W2, the increase in quantity supplied only increase by a small amount (Q1 to Q2) since the quantity supply of labour is unresponsive to the change in wage causing large labour shortages and vacancies in short run.}

However, in the long run, government policy may influence the supply of software engineers the most. {x1:For example, China's 15th five year plans from 2026-2030, focusing on increasing software engineering supply and technological advancement.} {n:Goverment could achieve through subsidy on train program, so more labour recive education and training which increase supply of software engineers. It could also give subsidy to university to provide more STEM subjects. As a result, SL could shift right to SL2 and quantity supplied rise to Q3.}

Income and substitution effect may influence the supply of software engineers. {x2:Even it's a highly paid job, giving up this job increases the opportunity cost for leisure which is the substitute effect.} Workers may still perfer supplying less thier labour force, {k:causing income effect greater than substitution effect,} could be due to long working hours, stress heavy workload. {x3:So even, wage rate increases from W1 to W2, quality of labour supplied may drop to Q2 from Q1 as the willingness of workers substitute work for leisure.} Therefore, their working hours decreases and quantity supplied of software engineers decreased (since they've already earning high salaries, working less may not affect their standard of living significantly).

However, {del:it highly depends on} the availability of labours from other industries also influence the supply of software engineers. {a:Workers from other industry like a data analyst may have transferable skill and got attracted by the high wage rate of W2 of being a software engineering.} {x4:As a result, they may join this industry, causing the supply curve {del:upwards} shift right. Therefore, at W2, the supplied of labour may increase to Q3.}

{e:Overall, extent of qualification, government policy, income and substitution effect influence the supply of the software engineers. In my opinion, government subsidisation influences it the most because increasing STEM subjects in university, increasing the number of qualified labour,} {x5:also, it is easier for students to learn the most advance technology than a worker from other industries to self-learn.} {e:However, in short run, the supply of labour still won't change much as it takes a few years to finish a degree.}""",
 earned=[("A","Keeps to one occupation, software engineers, all the way through. The mark scheme requires this for Level 4."),
         ("N","Strongest chain: long, difficult training makes supply wage inelastic, so a rise in MRP raises the wage a lot and employment only a little."),
         ("N","Government subsidies for training and university STEM places shift the supply curve right in the long run."),
         ("K","Knows the backward-bending supply curve and gives a sensible reason (long hours and stress) and a reason high earners can afford more leisure."),
         ("A","Transferable skills from data analysts is a good, specific source of extra supply."),
         ("E","First \"However\": challenges the inelastic supply argument, because in the long run government subsidies can shift supply right."),
         ("E","Second \"However\": sets workers switching from other industries against the fall in hours from the income effect."),
         ("E","Picks government policy as the most important factor with a reason, and notes it will not change supply much in the short run.")],
 missed=["China's plan is about a different country's targets. It is not developed or linked back, so it adds little. The stem is about the UK.",
         "The substitution effect is the wrong way round. A higher wage raises the opportunity cost of leisure, so the worker works more. It is the cost of leisure that rises, not the cost of giving up the job.",
         "The backward-bending curve shows the hours one worker supplies. It does not show the number of software engineers in the occupation, which is what the question and the shortage are about. \"Quality\" should be \"quantity\".",
         "Switching from other occupations is caused here by the higher wage, which is a movement along the supply curve. The curve only shifts if something other than this wage changes, such as skills becoming easier to transfer.",
         "This compares ways of learning but does not say why policy has a bigger effect on supply than the other factors."],
 omitted=["Net migration and visa rules, which is one of the quickest ways to raise supply and is in the mark scheme.",
          "Non-monetary factors that draw people in (remote working, job satisfaction, flexibility) and the wage relative to other occupations or countries.",
          "Evaluation of the government policy itself: time lags, cost, and whether the trained workers stay in the UK or in the occupation.",
          "A weighing up inside each \"However\": how big, how quick or how likely the counter-argument is compared with the point it challenges. The second one brings in a new factor but never says whether switchers would outweigh the lost hours."],
 her=["herLabour", "herBackward"],
 dgnotes=[("ok","First diagram is well chosen: steep supply curves show inelasticity, and the shift to SL2 supports the policy paragraph."),
          ("miss","The first diagram does two jobs at once. W1 is used for both the starting wage and the wage after supply shifts, and there is no label for the shortage."),
          ("miss","The second diagram shifts the whole backward-bending curve to SL2, but nothing in the income and substitution paragraph causes a shift."),
          ("miss","Quantity on the second diagram should be labelled hours worked, because it shows one worker's choice.")],
 diagram="Two diagrams for the market for software engineers, wage on the vertical axis and number of engineers on the horizontal. (1) Inelastic supply: MRP shifts right from MRP1 to MRP2, the wage rises sharply from W1 to W2 and employment barely rises from Q1 to Q2. (2) Supply shifting right from S1 to S2 with demand unchanged, so the wage falls and employment rises.",
 improved="""{k:The supply of labour to an occupation is the number of workers willing and able to work in it at each wage rate.} {a:For software engineers in the UK, where vacancies are hard to fill, it may depend on training, pay and conditions compared with other jobs, migration and government policy.}

{a:Software engineering usually needs a strong grounding in maths and computer science, often a degree.} {n:Training takes several years, so few people can enter quickly when the wage rises. Supply is therefore wage inelastic in the short run. If demand for software raises the marginal revenue product of engineers, firms compete for a nearly fixed pool of workers. The wage rises sharply but employment rises only a little. At the old wage there is a shortage, which shows up as unfilled vacancies.}

[[dg:labInelastic]]

{e:How much training limits supply depends on the route in. Coding bootcamps, apprenticeships and data analysts with transferable skills can fill some junior roles within months, so supply may be more elastic there than for senior engineers who need years of experience.}

{a:Pay and conditions relative to other occupations also matter.} {n:If software firms offer remote working and flexible hours, the non-monetary rewards of the job rise. More people are then willing to work as engineers at each wage. Workers in related jobs may retrain and switch. Supply shifts to the right.}

{e:However, long hours and stress may work the other way. For a highly paid engineer, a further wage rise may lead them to work fewer hours or retire early, because the income effect outweighs the substitution effect. This affects the hours supplied more than the number of people in the occupation, so it is likely to be a smaller influence on the shortage.}

{a:Migration is another factor, as software skills transfer easily between countries.} {n:If the UK makes skilled worker visas easier or cheaper to obtain, engineers trained abroad can fill vacancies. The UK does not have to wait for new graduates. Supply shifts to the right within a shorter time. The shortage narrows and upward pressure on the wage falls.}

[[dg:labShift]]

{a:Government policy, such as funding more university computing places and digital apprenticeships, may raise the number of qualified workers.} {n:The cost of training falls for students, so more choose computing. In a few years more of them enter the labour market. Supply shifts right and vacancies are easier to fill.}

{e:This takes time and money, and it has an opportunity cost. Some graduates may move abroad or into other careers, and fast changes in technology such as AI could mean that the skills taught are out of date by the time students qualify.}

{e:Overall, training is likely to be the most significant influence in the short run, because it limits how fast anyone can enter however high the wage goes. Migration is probably the quickest way to relax that limit, while training policy is likely to matter more in the long run. The judgement depends on the level of the job: for senior roles, experience is hard to replace, so supply is likely to stay inelastic for much longer.}""",
 changes=[("Substitution and income effects are the right way round and applied to hours worked, not the number of engineers.","Accurate theory earns knowledge marks, and using it only where it applies lets it count as evaluation."),
          ("Switching occupation is caused by working conditions, so supply shifts. A higher wage alone would move along the curve.","Shift and movement are kept separate, so the chain and the diagram agree."),
          ("Migration and non-monetary factors are added.","A wider range of factors is needed for the top level of analysis, and migration is in the mark scheme."),
          ("China's plan is replaced by UK policy, with its costs and time lag.","Application stays on the occupation in the stem, and the policy is evaluated rather than just described."),
          ("Her two \"However\" paragraphs already evaluate. The new evaluation also says how much each point matters and what it depends on.","Level 3 asks for criticism of the assumptions and an informed judgement. Setting one factor against another without weighing them tends to stay in Level 2."),
          ("The conclusion ranks the factors by time period and level of job.","An informed judgement with a stated condition is what the top evaluation band asks for.")],
 band="22 to 24 / 25"),
]
