import './App.css'

function App() {

  let arr = [
    {
      id: 1,
      content:
        "React is a JavaScript library used to build interactive and dynamic user interfaces.It uses reusable components and a virtual DOM to create fast and efficient web applications.."
    },
    {
      id: 2,
      content:
        "Java is a powerful object-oriented programming language widely used for backend and enterprise applications.Java follows the principle of “write once, run anywhere” using the JVM. "
    },
    {
      id: 3,
      content:
        "Python is a simple and versatile programming language popular for web development, automation, AI, and data science.Python has a large collection of libraries that make development faster "
    }
  ]

  let result = arr.map((item, ind) => {
    return (
      <div className="card" key={item.id}>

        <h1>{item.id}</h1>

        <p>{item.content}</p>

        <button className="btn">
          Read More
        </button>

      </div>
    )
  })

  return (
    <div className="container">
      {result}
    </div>
  )
}

export default App