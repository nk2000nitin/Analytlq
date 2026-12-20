/* Assessment bank: c=category, q=question, o=options, a=index of correct option. Edit freely. */
const QUESTIONS=[
{c:"Excel",q:"Which function returns a value from another column based on a match in the first column?",o:["VLOOKUP","SUMIF","LEFT","COUNT"],a:0},
{c:"Excel",q:"How does SUMIFS differ from SUMIF?",o:["It supports several criteria","It ignores criteria","It only works on text","It counts rows"],a:0},
{c:"Excel",q:"A Pivot Table is mainly used to:",o:["Summarise large data by categories","Write macros","Remove duplicates only","Format fonts"],a:0},
{c:"SQL",q:"Which clause filters groups after aggregation?",o:["HAVING","WHERE","ORDER BY","LIMIT"],a:0},
{c:"SQL",q:"A LEFT JOIN returns:",o:["All rows from the left table plus matches","Only matching rows","All rows from the right table only","Only unmatched rows"],a:0},
{c:"SQL",q:"What does SELECT COUNT(*) return?",o:["Number of rows","Sum of all columns","Number of columns","Average value"],a:0},
{c:"Statistics",q:"Which measure is least affected by outliers?",o:["Median","Mean","Range","Variance"],a:0},
{c:"Statistics",q:"With a p-value of 0.03 at a 5% significance level, you:",o:["Reject the null hypothesis","Accept the null hypothesis","Cannot decide","Increase the sample"],a:0},
{c:"Statistics",q:"A correlation of -0.8 indicates:",o:["A strong negative relationship","A weak positive one","No relationship","Causation"],a:0},
{c:"Visualization",q:"Best chart for a trend over time?",o:["Line chart","Pie chart","Treemap","Radar chart"],a:0},
{c:"Visualization",q:"Pie charts work poorly when:",o:["There are many categories","There are 3 categories","Parts sum to 100%","Showing share"],a:0},
{c:"Visualization",q:"A scatter plot shows:",o:["Relationship between two numeric variables","Share of total","Trend of one category","Geographic data"],a:0},
{c:"Python",q:"The pandas library is mainly used for:",o:["Data tables (DataFrames)","Web design","Game graphics","Sending email"],a:0},
{c:"Python",q:"What does len([4, 7, 9]) return?",o:["3","20","9","4"],a:0},
{c:"Python",q:"df.groupby('region')['sales'].sum() does what?",o:["Total sales per region","Deletes regions","Sorts columns","Counts columns"],a:0},
{c:"Business Thinking",q:"Sales fell 10%. What is a sensible first step?",o:["Break the drop down by product, region and customer segment","Cut prices everywhere","Replace the sales team","Wait a quarter"],a:0},
{c:"Business Thinking",q:"Gross margin % equals:",o:["(Revenue - COGS) / Revenue","Profit / Cost","Revenue / COGS","Cost / Revenue"],a:0},
{c:"Business Thinking",q:"A good KPI is:",o:["Measurable and tied to a business goal","Easy to inflate","As many as possible","Unrelated to strategy"],a:0}
];
