import Card from "./Card.jsx"
import image1 from "./assets/spiderman.jpg";
import image2 from "./assets/ironman.jpg";
import image3 from "./assets/hulk.jpg";
import image4 from "./assets/thor.jpg";
import image5 from "./assets/captainamerica.jpg";

function App(){

       const cards=[
        {
            id:1,
            title:"Spiderman...!!",
            img:image1,
            description:"Spiderman is a fictional superhero created by writer Stan Lee and writer-artist Steve Ditko for Marvel Comics. He first appeared in Amazing Fantasy #15 in 1962.",
            role:"Hero",
            buttontext:"Click me"
        },
        {
            id:2,
            title:"Ironman...!!",
            img:image2,
            description:"Ironman is a fictional superhero created by writer Stan Lee and writer-artist Steve Ditko for Marvel Comics. He first appeared in Tales of Suspense #39 in 1963.",
            role:"Hero",
            buttontext:"Click me"
        },
        {
            id:3,
            title:"Hulk...!!",
            img:image3,
            description:"Hulk is a fictional superhero created by writer Stan Lee and writer-artist Jack Kirby for Marvel Comics. He first appeared in The Incredible Hulk #1 in 1962.",
            role:"Hero",
            buttontext:"Click me"
        },
        {
            id:4,
            title:"Thor...!!",
            img:image4,
            description:"Thor is a fictional superhero created by writer Stan Lee and writer-artist Jack Kirby for Marvel Comics. He first appeared in Journey into Mystery #83 in 1962.",
            role:"Hero",
            buttontext:"Click me"
        },
        {
            id:5,
            title:"Captain America...!!",
            img:image5,
            description:"Captain America is a fictional superhero created by writer Stan Lee and writer-artist Steve Ditko for Marvel Comics. He first appeared in Captain America #1 in 1941.",
            role:"Hero",
            buttontext:"Click me"
        }
    ]

  return(
    <>
      <h1>Day 52-React.js session</h1>

      <div>
          {
            cards.map((card) => (
              <Card 
                key={card.id}
                heading={card.title}
                role={card.role}
                img={card.img}
                description={card.description}
                buttontext={card.buttontext}
              />
            )
          )
          }
      </div>
             
    </>
  )
}
export default App