const webQuestions = [
 ['What does HTML stand for?', ['HyperText Markup Language','HighText Machine Language','Hyper Transfer Markup Language','Home Tool Markup Language'],0],
 ['Which CSS property changes text color?', ['font-style','background','color','text-align'],2],
 ['Which keyword declares a block-scoped variable?', ['var','let','define','static'],1],
 ['Which React hook manages local state?', ['useEffect','useRef','useState','useContext'],2],
 ['Which array method transforms each element?', ['filter','find','push','map'],3],
 ['Which HTML element creates a hyperlink?', ['a','p','div','img'],0],
 ['Which CSS layout is one-dimensional?', ['Grid','Flexbox','Float','Position'],1],
 ['Which event occurs when a button is pressed?', ['load','change','click','scroll'],2],
 ['What are React props used for?', ['Editing CSS files','Passing data to components','Creating databases','Installing packages'],1],
 ['Which method converts JSON text into a JavaScript value?', ['JSON.stringify','JSON.convert','JSON.read','JSON.parse'],3]
];

const subjects = [
  {name: 'Web Development', questions: webQuestions, minutes: 10},
  {name: "Java Programming", minutes: 10, questions: [
  [
    "Which keyword creates an object?",
    [
      "new",
      "class",
      "void",
      "static"
    ],
    0
  ],
  [
    "Which type stores true or false?",
    [
      "int",
      "boolean",
      "char",
      "double"
    ],
    1
  ],
  [
    "Which method starts a standard Java application?",
    [
      "start",
      "run",
      "main",
      "init"
    ],
    2
  ],
  [
    "Which keyword inherits a class?",
    [
      "implements",
      "import",
      "super",
      "extends"
    ],
    3
  ],
  [
    "Which collection allows duplicate elements?",
    [
      "ArrayList",
      "HashSet",
      "TreeSet",
      "Set"
    ],
    0
  ],
  [
    "Which operator compares primitive values for equality?",
    [
      "=",
      "==",
      "!=",
      "<"
    ],
    1
  ],
  [
    "Which block handles an exception?",
    [
      "try",
      "finally",
      "catch",
      "throw"
    ],
    2
  ],
  [
    "Which keyword prevents a class from being extended?",
    [
      "public",
      "static",
      "abstract",
      "final"
    ],
    3
  ],
  [
    "What is the first array index?",
    [
      "0",
      "1",
      "-1",
      "2"
    ],
    0
  ],
  [
    "Which method returns a String's length?",
    [
      "size()",
      "length()",
      "count()",
      "getLength()"
    ],
    1
  ]
]},
  {name: "DBMS", minutes: 10, questions: [
  [
    "Which key uniquely identifies a row?",
    [
      "Foreign key",
      "Primary key",
      "Index name",
      "Default value"
    ],
    1
  ],
  [
    "Which SQL command retrieves rows?",
    [
      "INSERT",
      "UPDATE",
      "SELECT",
      "DELETE"
    ],
    2
  ],
  [
    "Which clause filters rows before grouping?",
    [
      "ORDER BY",
      "GROUP BY",
      "HAVING",
      "WHERE"
    ],
    3
  ],
  [
    "What does ACID's A stand for?",
    [
      "Atomicity",
      "Availability",
      "Accuracy",
      "Access"
    ],
    0
  ],
  [
    "Which key references a key in another table?",
    [
      "Primary key",
      "Foreign key",
      "Sort key",
      "Candidate name"
    ],
    1
  ],
  [
    "Which function counts rows?",
    [
      "SUM()",
      "AVG()",
      "COUNT()",
      "MAX()"
    ],
    2
  ],
  [
    "Which command removes a table definition?",
    [
      "DELETE",
      "UPDATE",
      "SELECT",
      "DROP TABLE"
    ],
    3
  ],
  [
    "What does normalization primarily reduce?",
    [
      "Data redundancy",
      "Column names",
      "SQL keywords",
      "User accounts"
    ],
    0
  ],
  [
    "Which join returns only matching rows?",
    [
      "LEFT JOIN",
      "INNER JOIN",
      "FULL JOIN",
      "RIGHT JOIN"
    ],
    1
  ],
  [
    "Which clause sorts query results?",
    [
      "WHERE",
      "HAVING",
      "ORDER BY",
      "GROUP BY"
    ],
    2
  ]
]},
  {name: "Data Structures and Algorithms", minutes: 10, questions: [
  [
    "Which structure follows LIFO?",
    [
      "Queue",
      "Stack",
      "Graph",
      "Heap"
    ],
    1
  ],
  [
    "Which structure follows FIFO?",
    [
      "Stack",
      "Tree",
      "Queue",
      "Set"
    ],
    2
  ],
  [
    "What is binary search's worst-case time on a sorted array?",
    [
      "O(n)",
      "O(n²)",
      "O(1)",
      "O(log n)"
    ],
    3
  ],
  [
    "Which structure is commonly used for BFS?",
    [
      "Queue",
      "Stack",
      "Heap",
      "HashSet"
    ],
    0
  ],
  [
    "Which technique uses overlapping subproblems and optimal substructure?",
    [
      "Linear search",
      "Dynamic programming",
      "Bubble sort",
      "Hashing"
    ],
    1
  ],
  [
    "What is the worst-case time of linear search?",
    [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
    ],
    2
  ],
  [
    "Which sorting algorithm repeatedly swaps adjacent out-of-order elements?",
    [
      "Merge sort",
      "Selection sort",
      "Insertion sort",
      "Bubble sort"
    ],
    3
  ],
  [
    "Which traversal visits root before its children?",
    [
      "Preorder",
      "Inorder",
      "Postorder",
      "Reverse inorder"
    ],
    0
  ],
  [
    "What is the usual auxiliary space of iterative binary search?",
    [
      "O(n)",
      "O(1)",
      "O(log n)",
      "O(n²)"
    ],
    1
  ],
  [
    "Which structure stores nodes connected by edges?",
    [
      "Array",
      "Stack",
      "Graph",
      "Queue"
    ],
    2
  ]
]}
];
