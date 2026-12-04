/* Generated from the English manuscript by build_revision_companion.py. */
(function () {
  'use strict';
  var prose = {
  "01": {
    "lead": [
      "On September 11, 1972, Bay Area Rapid Transit opened twelve stations along the 28-mile segment between Fremont and MacArthur; BART's retrospective estimates that more than 15,000 people came to try the trains that day (Bay Area Rapid Transit, 2022).",
      "Before the railway opened, planners had no trips on it to count, yet they still had to forecast who would leave a car or a bus, how many trains would be needed, and how proposed fares would interact with travel time and station access. Any credible forecast had to use choices observed in an existing transport system to predict behavior in an institutional environment that the data had not yet seen. To make such a forecast, the researcher must specify whose choice is being modeled, which alternatives are available, what each traveler knows, and which parts of the environment will change. Those choices define the outcome to be estimated and the economic role of each coefficient."
    ]
  },
  "02": {
    "lead": [
      "By 1975, BART was no longer an alternative on a planning map. Commuters had made their choices, and the forecast could be compared with the record. A multinomial logit (MNL) model estimated with pre-BART data, then updated with the travel times and costs travelers faced in 1975, predicted a 6.4% BART share. The observed share was 6.2% (McFadden, 2000).",
      "Yet the same retrospective table reveals a telling discrepancy: for transit as a whole, the model predicted a 21.3% share whereas the observed share was 18.4%, and it misallocated switching across modes, particularly for alternatives requiring walk access. McFadden traced this divergence to two structural sources: the independence of irrelevant alternatives (IIA) property and unmodeled taste heterogeneity for walking. Both the accurate BART headline forecast and the wider cross-mode substitution error emerged from the very same fitted specification."
    ]
  },
  "03": {
    "lead": [
      "By 1975, Bay Area Rapid Transit had moved from a proposed alternative to an observed choice. The pre-BART model came close to the observed BART share and missed transit as a whole more widely (McFadden, 2000). That comparison poses an identification question: which features of travel behavior were pinned down by the pre-BART record, and which entered through restrictions imposed by the analyst?",
      "Multiple structural mechanisms can reproduce the same aggregate travel share: commuters may be deterred by high fares, long walk-access times, infrequent service, or residential distance from the corridor, and an aggregate share can easily mask offsetting responses across heterogeneous traveler groups. Yet a model that attributes low transit use to fare sensitivity will predict a steep ridership loss after a fare increase, whereas a model that attributes it to station-access costs or unmeasured service quality will predict a very different counterfactual trajectory."
    ],
    "continuation": [
      "The agency needs to know whether the structures consistent with its record agree on the proposed fare. The disagreement in equation (3.10) concerns admissible demand responses. A sampling interval describes variation around an estimator under chosen restrictions. More passengers observed at the same fare cannot settle that disagreement. A second fare helps only when it separates price from omitted service and demand shocks; welfare also needs a stable money coefficient in the normalized utility scale.",
      "The researcher must determine whether the unresolved direction belongs to the population model, the available sample, or the numerical evaluation before choosing a remedy."
    ]
  },
  "04": {
    "lead": [
      "The 1975 BART comparison placed three pieces of evidence side by side: a realized BART share, a realized total transit share, and variation in the attributes facing commuters. Although the pre-BART model tracked the BART share closely, it missed total transit by more; McFadden's retrospective traced the wider miss to how travelers were allocated across modes, particularly alternatives with walk access (McFadden, 2000).",
      "The choice of estimator determines which features of the empirical record discipline the structural parameters. Whereas maximum likelihood scores the complete probability distribution assigned to every observed choice, a moment estimator asks the model to match selected aggregate shares, orthogonality conditions, or conditional responses, and a simulation estimator approximates those analytical expectations when closed-form integrals are unavailable. The same behavioral model can therefore support multiple estimators that weight the data differently."
    ],
    "continuation": [
      "The choice of criterion determines how the available record disciplines the fare response. A likelihood trusts an induced probability law for observed records; a moment criterion states which discrepancies receive weight. Under misspecification, that choice can change the policy answer even when both estimators converge and both computations are accurate.",
      "The mathematical estimator in equation (4.1) therefore needs two kinds of justification. The observation process, institutional variation, and policy target support its population restrictions. Integration rules, derivatives, tolerances, and stopping conditions establish how accurately the program solves the corresponding sample problem."
    ]
  },
  "05": {
    "lead": [
      "In the simulated multinomial logit (MNL) project of Chapter 2, numerical acceptance requires finite parameter and policy outputs, choice probabilities that sum to unity, a negative price slope, and a vanishing score residual. Across the 199 nonparametric bootstrap replications, the raw SciPy optimizer flag reports convergence for 185 draws and warnings for fourteen; however, because all fourteen flagged draws satisfy the prespecified numerical acceptance criteria, the reported confidence interval retains all 199 replications.",
      "A warning may indicate failed optimization, or it may mean that a line search stopped under one software rule after the estimating equations had reached the accuracy required for this exercise. Deleting the fourteen replications without diagnosis would select the bootstrap sample by numerical convenience; retaining them without checking would leave the same numerical question unanswered."
    ]
  },
  "06": {
    "lead": [
      "In the 1975 retrospective evaluation of Bay Area Rapid Transit, the pre-BART choice model predicted a 6.4% BART share—remarkably close to the observed 6.2%—but predicted a 21.3% share for total transit compared with an observed 18.4%, while misallocating ridership across walk-access and drive-access modes (McFadden, 2000).",
      "Policies that rely on substitution across modes need evidence beyond the close BART share. A fare change, a service closure, and a welfare calculation therefore call on different parts of the model: an own-price response, cross-mode substitution, and a money scale with a stable choice set."
    ]
  },
  "07": {
    "lead": [
      "In the 1990 automobile tables of Berry et al. (1995), horsepower relative to weight, air conditioning, fuel economy, size, and price appear beside a Mazda 323, a Nissan Sentra, a Ford Escort, a Honda Accord, a BMW 735i, and other models. The estimated substitution matrix places those cars in both its rows and columns, with each cell reporting the estimated percentage change in the row model's market share after an increase of 1,000 dollars in the column model's price. Although the matrix summarizes implied aggregate responses, the underlying product file contains no person-level row linking the cars a buyer considered to the car that buyer actually chose.",
      "Aggregate sales counts reveal how many buyers chose the Mazda 323 at observed prices, but they do not directly record how many of those buyers would switch to a Nissan Sentra, choose another subcompact car, or exit the new-vehicle market altogether if the Mazda's price rose. A structural demand system supplies those missing substitution margins, which in turn govern implied markups, merger price effects, commodity taxes, and the returns to product entry."
    ]
  },
  "08": {
    "lead": [
      "Between 1982 and 1990, the United States Forest Service sold timber-harvesting contracts by first-price sealed-bid auction in two regions studied by Haile et al. (2003). In each sale, logging and mill firms submitted sealed bids for the right to harvest timber on federal land, with the highest bidder winning the contract and paying its own bid. While the administrative auction file recorded every submitted bid, the number of participating bidders, the Forest Service appraisal, acreage, and other tract attributes, it never directly recorded each firm's private valuation of the harvest contract.",
      "The institution had two payment rules. In a lump-sum sale, a bidder offered a total payment for the tract and bore the risk that realized timber volume differed from the Forest Service estimate. In a scaled sale, firms bid unit prices and payment used the volume measured at harvest. The Forest Service conducted a pre-sale cruise of each tract, and firms could have private information about volume, costs, inventories, or downstream sales. Those details affect whether a private-values model is a defensible description of the auction."
    ]
  },
  "09": {
    "lead": [
      "In the airline data studied by Ciliberto and Tamer (2009), a market is defined as a trip between two airports served by carriers such as American, Delta, United, or Southwest. For routes out of Dallas Love Field, this observed market structure also sits beside an unusual legal constraint: the Wright Amendment restricted service from Love Field until its partial repeal in 2006 reshaped the routes carriers could offer.",
      "An airport departure board records the market structure that actually materialized, but it neither reveals the operating profit each carrier expected from entry nor indicates whether an alternative set of carriers could also have formed a Nash equilibrium under the same demand, cost, airport-presence, and payoff-shock realizations. Those unrecorded equilibrium possibilities become decisive whenever a policy intervention shifts several carriers' entry incentives simultaneously."
    ]
  },
  "10": {
    "lead": [
      "At Madison Metro, the maintenance record did not end when a bus left the shop; instead, the same vehicle returned month after month with a new odometer reading and another maintenance entry. The records studied by Rust (1987) follow these states and decisions for each vehicle over time.",
      "At the start of a month, keeping an engine avoids the immediate expense of replacement, yet it sends an older engine into the following month. Replacing the engine pays a large cost now while returning the vehicle to a low-mileage condition. Although the ledger records which action was taken, it does not record the value attached to the months that followed."
    ]
  },
  "11": {
    "lead": [
      "The maintenance archive described by Rust (1987) followed the Madison Metro bus fleet from December 1974 (or the subsequent purchase date for newer vehicles) through May 1985. Each month contributes an odometer reading, while a maintenance diary records visits to the company shop and the components repaired or replaced.",
      "Harold Zurcher, the superintendent of maintenance, faced the recurring decision behind those entries: an engine could remain in service with ordinary maintenance and advance to a higher mileage state next month, or it could be overhauled or replaced at a large current cost and return to a low-mileage state."
    ]
  },
  "12": {
    "lead": [
      "The highest occupied mileage bin in the processed Madison teaching extract contains 27 monthly decisions, three of which are replacements. Although its observed replacement fraction of 0.1111 lies far above the fraction in the middle of the mileage distribution, the corresponding 95% Wilson interval runs from 0.0385 to 0.2806.",
      "Meanwhile, the two lowest bins contain thousands of decisions and no replacements at all, leaving several accounts possible. The population replacement probability may rise sharply at high mileage, yet the final bin's fraction may also be high simply because 27 observations leave substantial sampling variation, or because a coarse state pools buses with different histories, routes, or mechanical conditions. Because a smooth structural curve can pass through this record under any of those accounts, distinguishing them requires examining the number of decisions behind each probability, the neighboring-state pattern, within-bus histories, post-action transitions, and stability under alternative state definitions. An empirical probability becomes a structural value comparison only under maintained restrictions."
    ]
  },
  "13": {
    "lead": [
      "A household deciding whether to work also chooses hours, consumption, and saving. A wage increase changes the return to hours today and the resources carried into tomorrow. Participation depends on the value of that whole plan, while observed hours come from the households that choose to participate.",
      "The economic question is how current work and saving respond to wages and fixed participation costs. Identification must distinguish preference curvature from selection into work. The solution method must compare discrete actions after optimizing their continuous controls, including borrowing constraints and competing conditional optima. Conditional first-order conditions and participation probabilities put different restrictions on the same preference and transition parameters. A finite-horizon buffer-stock calculation checks the single-action EGM limit; participation and hours observations supply the additional evidence required for labor-supply estimation."
    ]
  },
  "14": {
    "lead": [
      "A young worker who spends a year at school gives up current earnings and changes the wages available later. A year in an occupation builds a different history. Two people can therefore reach the same age and schooling level with different experience, opportunities, and reasons for choosing their next job.",
      "Keane and Wolpin (1997) model schooling and occupational decisions as investments over a finite horizon. The economic question is how changes in tuition or wages alter those investments and lifetime earnings. The identifying problem is selection: observed wages belong to the occupations people chose, and persistent unobserved ability can influence the entire history. The likelihood must therefore follow selected wages and persistent types through whole histories. A terminal condition connects the observed ages to opportunities beyond the record, while backward induction carries those opportunities into earlier choices. Retirement and solar adoption extend this timing logic to absorbing decisions. Calibrated retirement and saving calculations check the numerical methods; the solar case adds the option value of waiting before adoption."
    ]
  },
  "15": {
    "lead": [
      "The telecommunications-equipment panel studied by Olley and Pakes (1996) spans 1974-1987, a period including the January 1984 AT&T divestiture. It records substantial entry and exit. A production-function regression must therefore account for firms' input choices and for which plants remain observed.",
      "Under the monotonicity restriction used below, investment reveals productivity known to managers before they choose inputs. A plant's closure removes its subsequent output from the panel and changes measured industry productivity. Recovering production coefficients requires combining the investment signal with selection of future productivity innovations. Higher capital can lower an exit threshold. The OLS capital-bias sign depends on productivity's covariance with capital after other inputs are residualized. The industry mass equation connects these choices to composition and separates within-plant productivity improvements from replacement through entry and exit. Numerical companions check the mass law and fit documented teaching moments."
    ]
  },
  "16": {
    "lead": [
      "An airline considering a new route must anticipate incumbents' responses. Service frequency, later entry, and exit can change the return to gates, schedules, and customer relationships. Each carrier plans ahead, so the competitive environment depends on the strategies of all carriers.",
      "Observed service choices reflect profitability, sunk entry costs, and anticipated responses from rivals. Recovering these incentives requires a state description and an equilibrium-selection model. A simulated capacity game supplies known payoffs against which policy-based estimators can be checked. An observed T-100 service panel then shows which carrier-segments remain active and where entry and exit are recorded. Changes in costs or ownership alter both current incentives and the strategies that determine future states."
    ]
  },
  "17": {
    "lead": [
      "Entry data record the firms that operate in a market. An equilibrium model describes the configurations supported by the realized payoffs. In a binary game with strategic substitution, some payoff realizations support both $(1,0)$ and $(0,1)$: either firm can be the sole entrant. Observing one configuration then leaves a question about the rule that selected it.",
      "The small markets studied by Bresnahan and Reiss (1991) turn this ambiguity into an empirical question about competition and fixed costs. The entry incentives developed earlier produce an equilibrium set; estimation must now determine which observed features vary across its members. In the two-firm substitutes game, entrant identity can change across equilibria while the number of entrants stays fixed. Its exact count law therefore carries information that loose probability bounds discard. For a more general game, feasibility requires one admissible selection rule to reproduce all observed probabilities jointly. Explicit selection likelihoods and moment inequalities put different restrictions on that rule, and policy judgments inherit those restrictions."
    ]
  },
  "18": {
    "lead": [
      "The North American Free Trade Agreement took effect in 1994. Its employment consequences raise a question that also arises in the two-sector trade experiment below: when cheaper manufacturing goods move labor between sectors, whose income changes, and who benefits from lower consumer prices? An exposure regression can describe local differences. To account for wage adjustments, ownership income and tariff revenue together, the investigation needs an economy in which goods and factor markets clear.",
      "Household demand and firm decisions then sit inside an economy with endogenous prices and outside options, so the tariff answer needs balanced budget and market-clearing accounts. An aggregate gain can coexist with losses for workers or capital owners."
    ]
  },
  "19": {
    "lead": [
      "When a weak GDP reading arrives, a policymaker must decide whether it reflects a temporary shortfall in demand or lower potential output. National accounts observe output, not potential output. A model can use inflation and later observations to revise the allocation between trend and cycle. A revised output-gap estimate therefore reflects both additional information and the restrictions used to interpret it.",
      "The same inference problem arises when productivity or consumer types are unobserved in a microeconomic model: the observations reveal the state only through a specified law. Section 20.3 derives the Gaussian likelihood that supplies the common starting point. In each application below, the conditioning information and the decisions generating observations determine what a state estimate means and which parameters the data can identify."
    ]
  },
  "20": {
    "lead": [
      "In October 1979, the Federal Reserve under Paul Volcker shifted its operating procedure toward reserve growth to restrain inflation (Sablik, 2013). The monthly average effective federal funds rate reached 19.10% in June 1981, and the unemployment rate reached 10.8% in November and December 1982 (Federal Reserve Bank of St. Louis, n.d.a,b). Annual-average CPI-U inflation fell from 13.5% in 1980 to 3.2% in 1983 (Federal Reserve Bank of Minneapolis, n.d.); the interest-rate figure is a monthly average. How did the change in policy and expectations interact with the recession? What output path would a more gradual tightening have produced? Answering those questions requires restrictions linking spending, pricing and the monetary rule.",
      "The Volcker episode makes expectations central to the policy question. Household spending, firm pricing and the monetary rule respond to one another. Preference, technology and pricing coefficients can be maintained across a specified intervention, but their stability is an assumption to assess. A rule experiment changes the policy coefficients and resolves expectations under those maintained mechanisms. Connecting those choices to aggregate time series puts household spending, firm pricing and a policy rule in one observation law. Chapter 19 carries the Gaussian likelihood into smoothing and nonlinear particle methods."
    ]
  },
  "21": {
    "lead": [
      "Consider a cash transfer reaching households with different liquid assets and income risks. A family with savings can postpone spending; another with little cash may spend more of the transfer, depending on credit access, expected income and available goods. The question is which differences matter for the aggregate response, and how their individual decisions feed back through wages, returns and government finance.",
      "The dynamic choices in Chapter 11 now belong to a population. Saving policies induce a distribution, and the population's collective decisions can determine prices. The chapter builds two concrete objects: an executable household-and-distribution calculation at fixed prices $r=0.02$ and $w=1$, and a weighted description of 2019 Survey of Consumer Finances (SCF) wealth that averages five implicates in 2022 dollars. Survey net worth includes housing and business equity; the model holds a single liquid asset. Comparing the two requires an explicit measurement bridge."
    ]
  },
  "22": {
    "lead": [
      "In an illustrative BLP application with 100 products and 1000 markets, each random-coefficient update requires inverting market shares to recover mean utilities. The outer criterion depends on those recovered utilities, so repeated evaluations repeat the share calculation. Central finite differences require $2\\cdot\\dim(\\theta)$ perturbed evaluations for one gradient; an implicit derivative can reuse the solved share system.",
      "An outer gradient must follow the recovered mean utilities through every dependence of the criterion. Household policies and stationary distributions in Chapter 21 create the same dependence. The implicit function theorem differentiates a regular solved residual; unrolled differentiation follows the finite numerical calculation. Their agreement depends on smoothness, active constraints and solution accuracy, which independent perturbed solves can assess before the gradient guides an optimizer or posterior sampler."
    ]
  },
  "23": {
    "lead": [
      "The household economy in Chapter 21 must solve saving policies and propagate a distribution before its wealth moments can enter an estimator. With 500 wealth grid points, seven productivity states and aggregate uncertainty, repeating that calculation across many parameter candidates can be costly. A surrogate learns the parameter-to-moment mapping from a set of completed solves.",
      "Suppose the model is being used to explain a top-decile wealth share. An approximation that barely changes that share can still move a discount-factor estimate substantially if the moment map is flat in that direction. To assess that displacement, training error has to be read through the weighting matrix, parameter sensitivity and the criterion used for estimation. Neural likelihoods, posteriors and policy functions approximate different objects. Returning each candidate estimate to the reference solver connects prediction accuracy to the economic judgment the approximation is meant to support."
    ]
  },
  "24": {
    "lead": [
      "A replicator opens the FRED monetary-model example and finds GDP growth, annualized inflation and a quarterly average of the federal funds rate. Recovering its estimates requires the data vintage, the preceding quarter used in growth rates, the rate normalization, the fixed NK coefficients and the initial-state covariance. These inputs determine the likelihood. In the SCF example, a family's five imputation records represent the same sampled family and must be combined as survey implicates.",
      "The reported shock scale or wealth share depends on the complete route from raw observations through transformations, model solution and estimation. Making the dependencies explicit allows a replicator to distinguish a changed vintage from a changed economic restriction or numerical error. The project graph, provenance record and manifest carry that evidence through the calculation; journal requirements formalize the access and verification conditions under which the empirical claim can be examined."
    ]
  },
  "__old_13": {
    "lead": [
      "At Madison Metro, the maintenance record did not end when a bus left the shop; instead, the same vehicle returned month after month with a new odometer reading and another maintenance entry. The records studied by Rust (1987) follow these states and decisions for each vehicle over time.",
      "At the start of a month, keeping an engine avoids the immediate expense of replacement, yet it sends an older engine into the following month. Replacing the engine pays a large cost now while returning the vehicle to a low-mileage condition. Although the ledger records which action was taken, it does not record the value attached to the months that followed."
    ]
  },
  "__old_14": {
    "lead": [
      "The maintenance archive described by Rust (1987) followed the Madison Metro bus fleet from December 1974 (or the subsequent purchase date for newer vehicles) through May 1985. Each month contributes an odometer reading, while a maintenance diary records visits to the company shop and the components repaired or replaced.",
      "Harold Zurcher, the superintendent of maintenance, faced the recurring decision behind those entries: an engine could remain in service with ordinary maintenance and advance to a higher mileage state next month, or it could be overhauled or replaced at a large current cost and return to a low-mileage state."
    ]
  },
  "__old_15": {
    "lead": [
      "The highest occupied mileage bin in the processed Madison teaching extract contains 27 monthly decisions, three of which are replacements. Although its observed replacement fraction of 0.1111 lies far above the fraction in the middle of the mileage distribution, the corresponding 95% Wilson interval runs from 0.0385 to 0.2806.",
      "Meanwhile, the two lowest bins contain thousands of decisions and no replacements at all, leaving several accounts possible. The population replacement probability may rise sharply at high mileage, yet the final bin's fraction may also be high simply because 27 observations leave substantial sampling variation, or because a coarse state pools buses with different histories, routes, or mechanical conditions. Because a smooth structural curve can pass through this record under any of those accounts, distinguishing them requires examining the number of decisions behind each probability, the neighboring-state pattern, within-bus histories, post-action transitions, and stability under alternative state definitions. An empirical probability becomes a structural value comparison only under maintained restrictions."
    ]
  },
  "__old_16": {
    "lead": [
      "A household deciding whether to work also chooses hours, consumption, and saving. A wage increase changes the return to hours today and the resources carried into tomorrow. Participation depends on the value of that whole plan, while observed hours come from the households that choose to participate.",
      "The economic question is how current work and saving respond to wages and fixed participation costs. Identification must distinguish preference curvature from selection into work. The solution method must compare discrete actions after optimizing their continuous controls, including borrowing constraints and competing conditional optima. Conditional first-order conditions and participation probabilities put different restrictions on the same preference and transition parameters. A finite-horizon buffer-stock calculation checks the single-action EGM limit; participation and hours observations supply the additional evidence required for labor-supply estimation."
    ]
  },
  "__old_17": {
    "lead": [
      "A young worker who spends a year at school gives up current earnings and changes the wages available later. A year in an occupation builds a different history. Two people can therefore reach the same age and schooling level with different experience, opportunities, and reasons for choosing their next job.",
      "Keane and Wolpin (1997) model schooling and occupational decisions as investments over a finite horizon. The economic question is how changes in tuition or wages alter those investments and lifetime earnings. The identifying problem is selection: observed wages belong to the occupations people chose, and persistent unobserved ability can influence the entire history. The likelihood must therefore follow selected wages and persistent types through whole histories. A terminal condition connects the observed ages to opportunities beyond the record, while backward induction carries those opportunities into earlier choices. Retirement and solar adoption extend this timing logic to absorbing decisions. Calibrated retirement and saving calculations check the numerical methods; the solar case adds the option value of waiting before adoption."
    ]
  },
  "__old_19": {
    "lead": [
      "The telecommunications-equipment panel studied by Olley and Pakes (1996) spans 1974-1987, a period including the January 1984 AT&T divestiture. It records substantial entry and exit. A production-function regression must therefore account for firms' input choices and for which plants remain observed.",
      "Under the monotonicity restriction used below, investment reveals productivity known to managers before they choose inputs. A plant's closure removes its subsequent output from the panel and changes measured industry productivity. Recovering production coefficients requires combining the investment signal with selection of future productivity innovations. Higher capital can lower an exit threshold. The OLS capital-bias sign depends on productivity's covariance with capital after other inputs are residualized. The industry mass equation connects these choices to composition and separates within-plant productivity improvements from replacement through entry and exit. Numerical companions check the mass law and fit documented teaching moments."
    ]
  },
  "__old_18": {
    "lead": [
      "An airline considering a new route must anticipate incumbents' responses. Service frequency, later entry, and exit can change the return to gates, schedules, and customer relationships. Each carrier plans ahead, so the competitive environment depends on the strategies of all carriers.",
      "Observed service choices reflect profitability, sunk entry costs, and anticipated responses from rivals. Recovering these incentives requires a state description and an equilibrium-selection model. A simulated capacity game supplies known payoffs against which policy-based estimators can be checked. An observed T-100 service panel then shows which carrier-segments remain active and where entry and exit are recorded. Changes in costs or ownership alter both current incentives and the strategies that determine future states."
    ]
  },
  "__old_20": {
    "lead": [
      "Entry data record the firms that operate in a market. An equilibrium model describes the configurations supported by the realized payoffs. In a binary game with strategic substitution, some payoff realizations support both $(1,0)$ and $(0,1)$: either firm can be the sole entrant. Observing one configuration then leaves a question about the rule that selected it.",
      "The small markets studied by Bresnahan and Reiss (1991) turn this ambiguity into an empirical question about competition and fixed costs. The entry incentives developed earlier produce an equilibrium set; estimation must now determine which observed features vary across its members. In the two-firm substitutes game, entrant identity can change across equilibria while the number of entrants stays fixed. Its exact count law therefore carries information that loose probability bounds discard. For a more general game, feasibility requires one admissible selection rule to reproduce all observed probabilities jointly. Explicit selection likelihoods and moment inequalities put different restrictions on that rule, and policy judgments inherit those restrictions."
    ]
  },
  "__old_21": {
    "lead": [
      "The North American Free Trade Agreement took effect in 1994. Its employment consequences raise a question that also arises in the two-sector trade experiment below: when cheaper manufacturing goods move labor between sectors, whose income changes, and who benefits from lower consumer prices? An exposure regression can describe local differences. To account for wage adjustments, ownership income and tariff revenue together, the investigation needs an economy in which goods and factor markets clear.",
      "Household demand and firm decisions then sit inside an economy with endogenous prices and outside options, so the tariff answer needs balanced budget and market-clearing accounts. An aggregate gain can coexist with losses for workers or capital owners."
    ]
  },
  "__old_23": {
    "lead": [
      "When a weak GDP reading arrives, a policymaker must decide whether it reflects a temporary shortfall in demand or lower potential output. National accounts observe output, not potential output. A model can use inflation and later observations to revise the allocation between trend and cycle. A revised output-gap estimate therefore reflects both additional information and the restrictions used to interpret it.",
      "The same inference problem arises when productivity or consumer types are unobserved in a microeconomic model: the observations reveal the state only through a specified law. Section 20.3 derives the Gaussian likelihood that supplies the common starting point. In each application below, the conditioning information and the decisions generating observations determine what a state estimate means and which parameters the data can identify."
    ]
  },
  "__old_22": {
    "lead": [
      "In October 1979, the Federal Reserve under Paul Volcker shifted its operating procedure toward reserve growth to restrain inflation (Sablik, 2013). The monthly average effective federal funds rate reached 19.10% in June 1981, and the unemployment rate reached 10.8% in November and December 1982 (Federal Reserve Bank of St. Louis, n.d.a,b). Annual-average CPI-U inflation fell from 13.5% in 1980 to 3.2% in 1983 (Federal Reserve Bank of Minneapolis, n.d.); the interest-rate figure is a monthly average. How did the change in policy and expectations interact with the recession? What output path would a more gradual tightening have produced? Answering those questions requires restrictions linking spending, pricing and the monetary rule.",
      "The Volcker episode makes expectations central to the policy question. Household spending, firm pricing and the monetary rule respond to one another. Preference, technology and pricing coefficients can be maintained across a specified intervention, but their stability is an assumption to assess. A rule experiment changes the policy coefficients and resolves expectations under those maintained mechanisms. Connecting those choices to aggregate time series puts household spending, firm pricing and a policy rule in one observation law. Chapter 19 carries the Gaussian likelihood into smoothing and nonlinear particle methods."
    ]
  },
  "__old_24": {
    "lead": [
      "Consider a cash transfer reaching households with different liquid assets and income risks. A family with savings can postpone spending; another with little cash may spend more of the transfer, depending on credit access, expected income and available goods. The question is which differences matter for the aggregate response, and how their individual decisions feed back through wages, returns and government finance.",
      "The dynamic choices in Chapter 11 now belong to a population. Saving policies induce a distribution, and the population's collective decisions can determine prices. The chapter builds two concrete objects: an executable household-and-distribution calculation at fixed prices $r=0.02$ and $w=1$, and a weighted description of 2019 Survey of Consumer Finances (SCF) wealth that averages five implicates in 2022 dollars. Survey net worth includes housing and business equity; the model holds a single liquid asset. Comparing the two requires an explicit measurement bridge."
    ]
  },
  "25": {
    "lead": [
      "In an illustrative BLP application with 100 products and 1000 markets, each random-coefficient update requires inverting market shares to recover mean utilities. The outer criterion depends on those recovered utilities, so repeated evaluations repeat the share calculation. Central finite differences require $2\\cdot\\dim(\\theta)$ perturbed evaluations for one gradient; an implicit derivative can reuse the solved share system.",
      "An outer gradient must follow the recovered mean utilities through every dependence of the criterion. Household policies and stationary distributions in Chapter 21 create the same dependence. The implicit function theorem differentiates a regular solved residual; unrolled differentiation follows the finite numerical calculation. Their agreement depends on smoothness, active constraints and solution accuracy, which independent perturbed solves can assess before the gradient guides an optimizer or posterior sampler."
    ]
  },
  "26": {
    "lead": [
      "The household economy in Chapter 21 must solve saving policies and propagate a distribution before its wealth moments can enter an estimator. With 500 wealth grid points, seven productivity states and aggregate uncertainty, repeating that calculation across many parameter candidates can be costly. A surrogate learns the parameter-to-moment mapping from a set of completed solves.",
      "Suppose the model is being used to explain a top-decile wealth share. An approximation that barely changes that share can still move a discount-factor estimate substantially if the moment map is flat in that direction. To assess that displacement, training error has to be read through the weighting matrix, parameter sensitivity and the criterion used for estimation. Neural likelihoods, posteriors and policy functions approximate different objects. Returning each candidate estimate to the reference solver connects prediction accuracy to the economic judgment the approximation is meant to support."
    ]
  },
  "27": {
    "lead": [
      "A replicator opens the FRED monetary-model example and finds GDP growth, annualized inflation and a quarterly average of the federal funds rate. Recovering its estimates requires the data vintage, the preceding quarter used in growth rates, the rate normalization, the fixed NK coefficients and the initial-state covariance. These inputs determine the likelihood. In the SCF example, a family's five imputation records represent the same sampled family and must be combined as survey implicates.",
      "The reported shock scale or wealth share depends on the complete route from raw observations through transformations, model solution and estimation. Making the dependencies explicit allows a replicator to distinguish a changed vintage from a changed economic restriction or numerical error. The project graph, provenance record and manifest carry that evidence through the calculation; journal requirements formalize the access and verification conditions under which the empirical claim can be examined."
    ]
  }
};
  Object.keys(prose).forEach(function (id) {
    var realId = id.indexOf('__old_') === 0 ? id.slice(6) : id; var chapter = window.SE_P[realId], entry = prose[id];
    if (!chapter) return;
    chapter.englishOpening = entry.lead;
    (chapter.secs || []).forEach(function (section) {
      if (entry.continuation && section.t.en === 'What the investigation established') {
        section.narrativeContinuation = true;
        section.englishContinuationBlocks = entry.continuation.map(function (text) { return ['p', {en: text}]; }).concat((section.bl || []).filter(function (block) { return ['p', 'lead', 'ul', 'ol'].indexOf(block[0]) < 0; }));
        section.t.en = id === '03' ? 'Identifying the fare response' : 'Choosing evidence for the fare response';
      }
    });
  });
  window.SE_NARRATIVE_LEAD = function (chapter, language) {
    var opening = chapter.localizedOpening && chapter.localizedOpening[language];
    if (!opening && language === 'en') opening = chapter.englishOpening;
    if (!opening) return chapter.lead || [];
    var paragraph = 0, insertion = 0, blocks = [];
    (chapter.lead || []).forEach(function (block) {
      if ((block[0] === 'p' || block[0] === 'lead') && paragraph < opening.length) {
        var pair = {}; pair[language] = opening[paragraph++];
        blocks.push([block[0], pair]);
        insertion = blocks.length;
      } else blocks.push(block);
    });
    var remaining = opening.slice(paragraph).map(function (text) { var pair = {}; pair[language] = text; return ['p', pair]; });
    blocks.splice.apply(blocks, [insertion, 0].concat(remaining));
    return blocks;
  };
})();
