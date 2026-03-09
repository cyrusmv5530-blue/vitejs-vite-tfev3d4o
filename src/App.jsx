import './App.css'
import seal from './assets/seal.png'
import Practice from './Practice.jsx'
import JobCard from './assets/components/JobCard.jsx'
import Header from './assets/components/Header.jsx'
import InterestCard from './assets/components/InterestCard.jsx'

function App() {

  const yourName = "Cyrus";

  const currentYear = 2026;


  return (


  


    <div className>

<h1 className="text-4xl font-bold text-blue-600
	bg-yellow-100 p-8 rounded-xl">
  Tailwind is working!
</h1>


      <Practice/>

      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p>I’m learning React in {currentYear}.</p>

      <p>This is my first React component!</p>

      <img src={seal} alt="picture" width="200"></img>

      <JobCard/>

      <br></br>

      <InterestCard/>

      <h3>I am a excited to build...</h3>
<ul>
      <li>Apps</li>
      <li>Websites</li>
      <li>Capstone Project</li>
</ul>



  


    </div>

  );

}


export default App;
