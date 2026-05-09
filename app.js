// new
const parant = React.createElement("div",{id :"parent"},[
   [React.createElement("div",{id:"child"},
    React.createElement("h1",{},"this is h1 tage!"), 
      React.createElement("h2",{},"this is h2 tage!"))],

   [React.createElement("div",{id:"child2"},
   React.createElement("h1",{},"this is h1 tage!"), 
   React.createElement("h2",{},"this is h2 tage!"))]
   
   
])

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parant);



