const questions = [
  {
    id: 1,
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Markup Logic",
      "Home Tool Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    id: 2,
    question: "Which hook is used for side effects in React?",
    options: ["useState", "useEffect", "useRef", "useContext"],
    answer: "useEffect"
  },
  {
    id: 3,
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Creative Style System",
      "Computer Style Syntax",
      "Colorful Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    id: 4,
    question: "Which company created React?",
    options: ["Google", "Microsoft", "Meta", "Apple"],
    answer: "Meta"
  },
  {
    id: 5,
    question: "What is the correct way to create a React component?",
    options: [
      "function MyComponent() { return <div/> }",
      "class MyComponent { render(<div/>) }",
      "const MyComponent = <div/>",
      "create component MyComponent = div"
    ],
    answer: "function MyComponent() { return <div/> }"
  }
];

export default questions;