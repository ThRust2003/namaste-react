const parent =React.createElement("div",{
    id:"parent",
},
"from Rohan"
);
const element=React.createElement("h1",{
    id:"heading",xyz:"this is param"
 },["HELLO FROM JS",[parent,parent]]);
    const root=ReactDOM.createRoot(document.getElementById("root"));
    root.render(element);