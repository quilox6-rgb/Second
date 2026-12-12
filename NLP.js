
const originalQuestions = [
  {
    q: `In the bakery problem, what does x represent?`,
    opts: ["Number of loaves of bread", "Number of cakes produced", "Total labour hours", "Total units of flour"],
    ans: 1
  },
  {
    q: `In the bakery problem, what does y represent?`,
    opts: ["Number of cakes produced", "Total profit", "Number of loaves of bread", "Total labour hours"],
    ans: 2
  },
  {
    q: `What is the profit earned from producing one cake?`,
    opts: ["₦500", "₦1,000", "₦1,500", "₦2,000"],
    ans: 3
  },
  {
    q: `What is the profit earned from producing one loaf of bread?`,
    opts: ["₦1,000", "₦1,500", "₦2,000", "₦2,500"],
    ans: 0
  },
  {
    q: `Which of the following is the correct objective function?`,
    opts: ["Max Z = 1000x + 2000y", "Max Z = 2000x + 1000y", "Min Z = 2000x + 1000y", "Max Z = 2000x + 2000y"],
    ans: 1
  },
  {
    q: `How many labour hours are available to the bakery?`,
    opts: ["5 hours", "6 hours", "8 hours", "10 hours"],
    ans: 2
  },
  {
    q: `How many units of flour are available to the bakery?`,
    opts: ["3 units", "4 units", "8 units", "5 units"],
    ans: 3
  },
  {
    q: `Which of the following correctly represents the labour constraint?`,
    opts: ["2x + y ≤ 8", "x + y ≤ 8", "2x + 2y ≤ 8", "x + 2y ≤ 8"],
    ans: 0
  },
  {
    q: `Which of the following correctly represents the flour constraint?`,
    opts: ["2x + y ≤ 5", "x + y ≤ 5", "2x + 2y ≤ 5", "x + y ≤ 8"],
    ans: 1
  },
  {
    q: `Why is the inequality sign ≤ used in the bakery constraints?`,
    opts: ["Production must exceed available resources", "Profit must be negative", "Resource usage must not exceed available resources", "All variables must be equal"],
    ans: 2
  },
  {
    q: `Which of the following represents the non-negativity constraints?`,
    opts: ["x ≤ 0, y ≤ 0", "x = 0, y = 0", "x ≥ 0, y ≤ 0", "x ≥ 0, y ≥ 0"],
    ans: 3
  },
  {
    q: `How many resource constraints are present in the original bakery LP model, excluding non-negativity?`,
    opts: ["Two", "Three", "Four", "Five"],
    ans: 0
  },
  {
    q: `What is the purpose of introducing slack variables in the simplex method?`,
    opts: ["To increase the objective function", "To convert inequality constraints into equations", "To remove the objective function", "To make all profits equal"],
    ans: 1
  },
  {
    q: `Which slack variable is introduced for the labour constraint?`,
    opts: ["S2", "Z", "S1", "Y"],
    ans: 2
  },
  {
    q: `Which slack variable is introduced for the flour constraint?`,
    opts: ["S1", "X", "Z", "S2"],
    ans: 3
  },
  {
    q: `Which is the correct standard form of the labour constraint?`,
    opts: ["2x + y + S1 = 8", "2x + y - S1 = 8", "x + y + S1 = 5", "2x + 2y + S1 = 8"],
    ans: 0
  },
  {
    q: `Which is the correct standard form of the flour constraint?`,
    opts: ["2x + y + S2 = 8", "x + y + S2 = 5", "x + y - S2 = 5", "2x + y + S2 = 5"],
    ans: 1
  },
  {
    q: `In the initial simplex table, what is the initial value of the objective function Z?`,
    opts: ["₦1,000", "₦2,000", "₦0", "₦8,000"],
    ans: 2,
    table: "initial"
  },
  {
    q: `In the initial simplex table, which variables are initially in the basis?`,
    opts: ["x and y", "x and S1", "y and S2", "S1 and S2"],
    ans: 3,
    table: "initial"
  },
  {
    q: `Which variable enters the basis first?`,
    opts: ["x", "y", "S1", "S2"],
    ans: 0,
    table: "initial"
  },
  {
    q: `In the initial simplex table, why is x selected as the entering variable?`,
    opts: ["It has the smallest RHS value", "It has the most negative coefficient in the Z row", "It has the largest slack value", "It has the smallest positive coefficient"],
    ans: 1,
    table: "initial"
  },
  {
    q: `Using the initial simplex table, what is the ratio for the first labour row?`,
    opts: ["8/1 = 8", "5/1 = 5", "8/2 = 4", "5/2 = 2.5"],
    ans: 2,
    table: "initial"
  },
  {
    q: `Using the initial simplex table, what is the ratio for the flour row?`,
    opts: ["8/2 = 4", "8/1 = 8", "5/2 = 2.5", "5/1 = 5"],
    ans: 3,
    table: "initial"
  },
  {
    q: `Which variable leaves the basis during the first iteration?`,
    opts: ["S1", "S2", "x", "y"],
    ans: 0,
    table: "initial"
  },
  {
    q: `Why does S1 leave the basis in the first iteration?`,
    opts: ["It has the largest coefficient", "It has the smallest positive ratio", "It has the most negative coefficient", "It has the largest RHS value"],
    ans: 1,
    table: "initial"
  },
  {
    q: `What is the pivot element in the first iteration?`,
    opts: ["1", "5", "2", "8"],
    ans: 2,
    table: "initial"
  },
  {
    q: `What operation is performed on the pivot row to make the pivot element equal to 1?`,
    opts: ["Multiply the row by 2", "Subtract the row from itself", "Add 2000 to every element", "Divide every element in the row by 2"],
    ans: 3,
    table: "initial"
  },
  {
    q: `After dividing the first row by the pivot element, what is the new RHS value?`,
    opts: ["4", "8", "2", "5"],
    ans: 0,
    table: "iteration"
  },
  {
    q: `After the first iteration, what is the coefficient of y in the x row?`,
    opts: ["1", "0.5", "2", "0"],
    ans: 1,
    table: "iteration"
  },
  {
    q: `Which operation is used to eliminate x from the second constraint row?`,
    opts: ["R2 = R2 + R1", "R2 = R2 × 2", "R2 = R2 - R1", "R2 = R2 ÷ 2"],
    ans: 2,
    table: "initial"
  },
  {
    q: `Which operation is used to eliminate x from the Z row?`,
    opts: ["RZ = RZ - 2000R1", "RZ = RZ × 2000", "RZ = RZ ÷ 2000", "RZ = RZ + 2000R1"],
    ans: 3,
    table: "initial"
  },
  {
    q: `What is the RHS value in the x row?`,
    opts: ["4", "5", "8", "1"],
    ans: 0,
    table: "iteration"
  },
  {
    q: `From the first iteration table, what is the RHS value in the S2 row?`,
    opts: ["4", "1", "5", "8"],
    ans: 1,
    table: "iteration"
  },
  {
    q: `From the first iteration table, what is the coefficient of S1 in the S2 row?`,
    opts: ["0.5", "1", "-0.5", "0"],
    ans: 2,
    table: "iteration"
  },
  {
    q: `From the first iteration table, what is the coefficient of S1 in the Z row?`,
    opts: ["0", "500", "-1000", "1000"],
    ans: 3,
    table: "iteration"
  },
  {
    q: `After the first iteration, which variables are in the basis?`,
    opts: ["x and S2", "x and y", "S1 and S2", "y and S1"],
    ans: 0,
    table: "iteration"
  },
  {
    q: `What is the value of x obtained from the final simplex table?`,
    opts: ["0", "4", "5", "8"],
    ans: 1,
    table: "iteration"
  },
  {
    q: `What is the value of y obtained from the final simplex table?`,
    opts: ["4", "5", "1", "0"],
    ans: 3,
    table: "iteration"
  },
  {
    q: `What is the maximum profit obtained from the bakery problem?`,
    opts: ["₦5,000", "₦6,000", "₦8,000", "₦10,000"],
    ans: 2,
    table: "iteration"
  },
  {
    q: `Using the optimal solution, calculate the profit:
    Z = 2000(4) + 1000(0).`,
    opts: ["₦8,000", "₦4,000", "₦5,000", "₦10,000"],
    ans: 0,
    table: "iteration"
  },
  {
    q: `What does it mean when there are no negative coefficients in the Z row of the final simplex table?`,
    opts: ["The problem is infeasible", "The current solution is optimal", "The problem has no constraints", "The profit is zero"],
    ans: 1,
    table: "iteration"
  },
  {
    q: `At the optimal solution, how many units of flour are used?`,
    opts: ["5 units", "8 units", "4 units", "2 units"],
    ans: 2,
    table: "iteration"
  },
  {
    q: `How many units of flour remain unused at the optimal solution?`,
    opts: ["0 units", "2 units", "4 units", "1 unit"],
    ans: 3,
    table: "iteration"
  },
  {
    q: `At the optimal solution, how many labour hours are used?`,
    opts: ["8 hours", "5 hours", "4 hours", "6 hours"],
    ans: 0,
    table: "iteration"
  },
  {
    q: `How many labour hours remain unused at the optimal solution?`,
    opts: ["1 hour", "0 hours", "2 hours", "4 hours"],
    ans: 1,
    table: "iteration"
  },
  {
    q: `What is the value of slack variable S1 at the optimal solution?`,
    opts: ["1", "4", "0", "5"],
    ans: 2,
    table: "iteration"
  },
  {
    q: `What is the value of slack variable S2 at the optimal solution?`,
    opts: ["0", "4", "5", "1"],
    ans: 3,
    table: "iteration"
  },
  {
    q: `Which resource is completely exhausted at the optimal solution?`,
    opts: ["Labour", "Flour", "Both labour and flour", "Neither labour nor flour"],
    ans: 0,
    table: "iteration"
  },
  {
    q: `Which of the following best describes the optimal production plan?`,
    opts: ["Produce 4 loaves and no cakes", "Produce 4 cakes and no loaves", "Produce 5 cakes and no loaves", "Produce 2 cakes and 2 loaves"],
    ans: 1
  },
  {
    q: `If the bakery produces 2 cakes and 2 loaves, how many labour hours will be used?`,
    opts: ["4 hours", "5 hours", "6 hours", "8 hours"],
    ans: 2
  },
  {
    "q": "The simplex method is primarily used to solve which type of problem?",
    "opts": [
      "Linear programming problems",
      "Quadratic equations only",
      "Differential equations",
      "Probability distributions"
    ],
    "ans": 0
  },
  {
    "q": "Who developed the simplex method?",
    "opts": [
      "Isaac Newton",
      "George Dantzig",
      "Alan Turing",
      "Blaise Pascal"
    ],
    "ans": 1
  },
  {
    "q": "What is the main purpose of the simplex method?",
    "opts": [
      "To find any feasible solution",
      "To convert all variables to integers",
      "To find an optimal solution by moving between basic feasible solutions",
      "To remove all constraints"
    ],
    "ans": 2
  },
  {
    "q": "What is a feasible solution in linear programming?",
    "opts": [
      "A solution satisfying all constraints and non-negativity conditions",
      "A solution that gives zero profit",
      "A solution with negative variables",
      "A solution that ignores resource limits"
    ],
    "ans": 0
  },
  {
    "q": "What is a basic feasible solution (BFS)?",
    "opts": [
      "Any point outside the feasible region",
      "A feasible solution obtained by setting non-basic variables to zero and solving for basic variables",
      "A solution where every variable is positive",
      "A solution that violates one constraint"
    ],
    "ans": 1
  },
  {
    "q": "In a simplex tableau, what does BV usually stand for?",
    "opts": [
      "Best value",
      "Basic variable",
      "Bounded value",
      "Basis vector"
    ],
    "ans": 1
  },
  {
    "q": "Which variables are set to zero to obtain the initial basic solution in the usual slack-variable setup?",
    "opts": [
      "Basic variables",
      "Objective coefficients",
      "Non-basic variables",
      "RHS values"
    ],
    "ans": 2
  },
  {
    "q": "What is the role of slack variables in a constraint of type ≤?",
    "opts": [
      "They measure unused resources and convert the inequality into an equation",
      "They reduce the objective coefficient",
      "They make the constraint stricter",
      "They represent negative production"
    ],
    "ans": 0
  },
  {
    "q": "What is subtracted from a ≥ constraint to convert it toward an equation?",
    "opts": [
      "A positive slack variable",
      "A surplus variable",
      "The RHS",
      "The objective variable"
    ],
    "ans": 1
  },
  {
    "q": "For an equality constraint, what additional variable may be needed to create an initial basis?",
    "opts": [
      "Slack variable only",
      "Surplus variable only",
      "Artificial variable",
      "Decision variable"
    ],
    "ans": 2
  },
  {
    "q": "What is the entering variable in a simplex iteration?",
    "opts": [
      "A non-basic variable selected to enter the basis",
      "The variable with the largest RHS",
      "A variable that is always zero",
      "The variable removed from the model"
    ],
    "ans": 0
  },
  {
    "q": "What is the leaving variable?",
    "opts": [
      "The variable with the largest objective coefficient",
      "The basic variable that leaves the basis after the ratio test",
      "Any decision variable",
      "The objective function"
    ],
    "ans": 1
  },
  {
    "q": "What is the pivot element?",
    "opts": [
      "The RHS of the objective row",
      "The smallest objective coefficient",
      "The element at the intersection of the entering column and leaving row",
      "Any zero in the tableau"
    ],
    "ans": 2
  },
  {
    "q": "Why is the pivot row divided by the pivot element?",
    "opts": [
      "To make the pivot element equal to 1",
      "To make the RHS zero",
      "To remove all slack variables",
      "To make every coefficient negative"
    ],
    "ans": 0
  },
  {
    "q": "Why are row operations performed on the other rows after normalising the pivot row?",
    "opts": [
      "To increase all RHS values",
      "To make the other entries in the pivot column zero",
      "To remove the objective function",
      "To change the constraint limits"
    ],
    "ans": 1
  },
  {
    "q": "In the common maximisation tableau with negative objective coefficients, how is the entering column selected?",
    "opts": [
      "Choose the most positive RHS",
      "Choose the smallest RHS",
      "Choose the most negative coefficient in the objective row",
      "Choose any zero column"
    ],
    "ans": 2
  },
  {
    "q": "What is the purpose of the minimum positive ratio test?",
    "opts": [
      "To determine the leaving basic variable while maintaining feasibility",
      "To select the largest profit coefficient",
      "To calculate the number of constraints",
      "To make every ratio negative"
    ],
    "ans": 0
  },
  {
    "q": "Which values are used in the standard minimum ratio test?",
    "opts": [
      "RHS divided by positive entries in the entering column",
      "Objective coefficient divided by RHS",
      "RHS divided by negative entries only",
      "All entries in the pivot row added together"
    ],
    "ans": 0
  },
  {
    "q": "What should be done with a row whose entering-column coefficient is zero or negative in the standard ratio test?",
    "opts": [
      "Include it as a negative ratio",
      "Exclude it from the positive ratio test",
      "Replace it with the RHS",
      "Always choose it as the pivot row"
    ],
    "ans": 1
  },
  {
    "q": "For a maximisation tableau using the common negative-coefficient convention, when is the current solution optimal?",
    "opts": [
      "When every RHS is negative",
      "When all basic variables are zero",
      "When no negative coefficient remains in the objective row",
      "When the pivot element is negative"
    ],
    "ans": 2
  },
  {
    "q": "What does an unbounded linear programming problem mean?",
    "opts": [
      "The objective value can improve indefinitely without violating constraints",
      "There are no decision variables",
      "Every constraint is an equality",
      "The feasible region contains only one point"
    ],
    "ans": 0
  },
  {
    "q": "What does an infeasible linear programming problem mean?",
    "opts": [
      "The objective function is zero",
      "No solution satisfies all constraints simultaneously",
      "The objective value is very large",
      "There are too many variables"
    ],
    "ans": 1
  },
  {
    "q": "What is degeneracy in the simplex method?",
    "opts": [
      "A basic feasible solution has at least one basic variable equal to zero",
      "All decision variables are non-basic",
      "The objective function has no coefficients",
      "Every constraint is redundant"
    ],
    "ans": 0
  },
  {
    "q": "What are alternate optimal solutions?",
    "opts": [
      "Solutions that violate the constraints",
      "Different feasible solutions that give the same optimal objective value",
      "Solutions with different objective values",
      "Solutions that require artificial variables"
    ],
    "ans": 1
  },
  {
    "q": "What is a redundant constraint?",
    "opts": [
      "A constraint that changes the objective function",
      "A constraint that is always violated",
      "A constraint whose removal does not change the feasible region",
      "A constraint with a negative RHS only"
    ],
    "ans": 2
  },
  {
    "q": "What is the feasible region?",
    "opts": [
      "The set of all points satisfying every constraint",
      "The set of all points outside the constraints",
      "Only the optimal point",
      "The set of objective coefficients"
    ],
    "ans": 0
  },
  {
    "q": "What does the objective function represent?",
    "opts": [
      "The resource limits",
      "The quantity to be maximised or minimised",
      "The number of slack variables",
      "The pivot row"
    ],
    "ans": 1
  },
  {
    "q": "What are decision variables?",
    "opts": [
      "Variables representing the choices or activity levels to be determined",
      "Variables that must always equal one",
      "Variables used only for row numbering",
      "The RHS constants"
    ],
    "ans": 0
  },
  {
    "q": "Why are non-negativity restrictions commonly imposed on production variables?",
    "opts": [
      "Because production quantities cannot normally be negative",
      "To ensure all profits are negative",
      "To remove the objective function",
      "To force all resources to be unused"
    ],
    "ans": 0
  },
  {
    "q": "Which is a common assumption of linear programming?",
    "opts": [
      "Non-linearity",
      "Proportionality",
      "Random coefficients",
      "Unrestricted uncertainty"
    ],
    "ans": 1
  },
  {
    "q": "The additivity assumption in linear programming means that:",
    "opts": [
      "Total contribution is the sum of individual variable contributions",
      "Every variable has the same value",
      "All constraints must be equalities",
      "The objective function must be zero"
    ],
    "ans": 0
  },
  {
    "q": "The divisibility assumption means that:",
    "opts": [
      "Decision variables must be whole numbers",
      "Decision variables may take fractional values where meaningful",
      "All variables must be binary",
      "Only slack variables may be fractional"
    ],
    "ans": 1
  },
  {
    "q": "The certainty assumption means that:",
    "opts": [
      "All coefficients are known and constant",
      "All coefficients change every iteration",
      "The solution is always unique",
      "The model has no constraints"
    ],
    "ans": 0
  },
  {
    "q": "Which method is commonly used to solve an LP graphically when it has two decision variables?",
    "opts": [
      "PERT",
      "Critical path method",
      "Graphical method",
      "Decision tree"
    ],
    "ans": 2
  },
  {
    "q": "Why is an LP model converted into standard form before applying the simplex method?",
    "opts": [
      "To express constraints as equations and prepare a suitable starting basis",
      "To remove all decision variables",
      "To turn it into a probability problem",
      "To eliminate the RHS"
    ],
    "ans": 0
  },
  {
    "q": "What is the Big M method used for?",
    "opts": [
      "Handling artificial variables by assigning them a large penalty in the objective function",
      "Finding the mean of RHS values",
      "Removing all slack variables",
      "Solving only transportation problems"
    ],
    "ans": 0
  },
  {
    "q": "What is the two-phase method designed to do?",
    "opts": [
      "Phase I finds a feasible basis; Phase II optimises the original objective",
      "Phase I maximises profit and Phase II ignores constraints",
      "Phase I removes decision variables and Phase II adds them",
      "Both phases calculate only slack values"
    ],
    "ans": 0
  },
  {
    "q": "In the two-phase method, what is the usual objective of Phase I?",
    "opts": [
      "Maximise the original profit",
      "Minimise the sum of artificial variables",
      "Maximise the number of constraints",
      "Minimise all decision variables"
    ],
    "ans": 1
  },
  {
    "q": "If artificial variables cannot all be reduced to zero at the optimum of Phase I, what does this imply?",
    "opts": [
      "The original LP is infeasible",
      "The original LP is unbounded",
      "The original LP has alternate optima",
      "The original LP has no objective function"
    ],
    "ans": 0
  },
  {
    "q": "What is the purpose of an artificial variable?",
    "opts": [
      "To provide an initial basic variable when slack or surplus variables do not provide a suitable starting basis",
      "To represent unused labour only",
      "To increase available resources",
      "To replace every decision variable"
    ],
    "ans": 0
  },
  {
    "q": "For a maximisation problem with a ≤ constraint, which variable is normally added?",
    "opts": [
      "Surplus variable",
      "Slack variable",
      "Artificial variable only",
      "Decision variable"
    ],
    "ans": 1
  },
  {
    "q": "What is one common way to handle a minimisation objective before using a maximisation-form simplex procedure?",
    "opts": [
      "Multiply the objective function by -1 or use an appropriate minimisation tableau convention",
      "Delete all constraints",
      "Set every variable to zero permanently",
      "Change every ≤ sign to ="
    ],
    "ans": 0
  },
  {
    "q": "What does the RHS column in a simplex tableau normally contain?",
    "opts": [
      "The current values of the basic variables",
      "Only objective coefficients",
      "The names of decision variables",
      "The pivot-column labels"
    ],
    "ans": 0
  },
  {
    "q": "What does a column with a single 1 and all other entries 0 represent in a canonical simplex tableau?",
    "opts": [
      "A basic variable column",
      "A redundant constraint",
      "An infeasible row",
      "An objective coefficient"
    ],
    "ans": 0
  },
  {
    "q": "What is the purpose of the objective row in a simplex tableau?",
    "opts": [
      "To track the objective function and indicate whether improvement is possible",
      "To list only resource quantities",
      "To identify the names of constraints",
      "To calculate ratios for every column"
    ],
    "ans": 0
  },
  {
    "q": "If no positive entry exists in the selected entering column among constraint rows, what may this indicate in a maximisation problem?",
    "opts": [
      "The current solution is infeasible",
      "The problem is unbounded in the improving direction",
      "The objective value is zero",
      "The model has alternate optima"
    ],
    "ans": 1
  },
  {
    "q": "What is the first step when formulating an LP model from a word problem?",
    "opts": [
      "Identify the decision variables",
      "Choose the pivot row",
      "Calculate the final tableau",
      "Apply the ratio test"
    ],
    "ans": 0
  },
  {
    "q": "Which is NOT a standard operation in a simplex pivot step?",
    "opts": [
      "Divide the pivot row by the pivot element",
      "Use row operations to zero other entries in the pivot column",
      "Select a leaving variable using the ratio test",
      "Randomly change the RHS values"
    ],
    "ans": 3
  },
  {
    "q": "What is sensitivity analysis used for after obtaining an optimal LP solution?",
    "opts": [
      "To examine how changes in model parameters may affect the optimal solution",
      "To shuffle decision variables",
      "To convert constraints into probabilities",
      "To remove the objective function"
    ],
    "ans": 0
  },
  {
    "q": "If an LP has more than two decision variables, which method is generally suitable for solving it systematically?",
    "opts": [
      "Graphical method only",
      "Simplex method",
      "Trial-and-error guessing only",
      "A pie chart"
    ],
    "ans": 1
  }
];
