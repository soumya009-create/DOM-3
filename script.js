//recepie adding section
const recepies = {
    ITALIAN: {
        title: "Spaghetti Carbonara",
        time: "20 minutes",
        ingrediants:["Spaghetti","Guanciale ","eggs","Pecorino Romano cheese","Black pepper" ],
        instructions:[
            "step-1:pour some water",
            "step-2:boil the water",
            "step-3:sturr the water ",
            "step-4:wait untill it created"
        ]
    },
    INDIAN: {
        title: "Butter Chicken",
        time: "45 minutes",
        ingrediants:["chicken","butter","galic","ginger","salt" ],
        instructions:[
            "step-1:pour some water",
            "step-2:boil the water",
            "step-3:sturr the water ",
            "step-4:wait untill it created"
        ]
    },
    KOREAN: {
        title: "Chicken Tacos",
        time: "30 minutes",
        ingrediants:["chicken","tackos","eggs","Pecorino Romano cheese","Black pepper" ],
        instructions:[
            "step-1:pour some water",
            "step-2:boil the water",
            "step-3:sturr the water ",
            "step-4:wait untill it created"
        ]
    },
    CHINESE: {
        title: "Chocolate Cake",
        time: "60 minutes",
        ingrediants:["chocolate","cake","eggs","Pecorino Romano cheese","pepper" ],
        instructions:[
            "step-1:pour some water",
            "step-2:boil the water",
            "step-3:sturr the water ",
            "step-4:wait untill it created"
        ]
    }
};

function showRecepie(foodType) {
    // Hide food selection
    document.getElementById('food-selection').classList.add('hidden');
    
    // Show recipe area
    document.getElementById('recipe-area').classList.remove('hidden');
    const recepie=recepies[foodType]
    // Update title
    document.getElementById('recipe-title').textContent =recepie.title



  let ingrediantlist=document.querySelector(".ingrediantlist")
  ingrediantlist.innerHTML=''
    recepie.ingrediants.forEach((element)=>{
        let li=document.createElement("li")

        li.textContent=element
        ingrediantlist.appendChild(li)
        
    });
    let instructionlist=document.querySelector(".instructionlist")
    instructionlist.innerHTML=''
    recepie.instructions.forEach(instruction=>{
        let li=document.createElement("li")
        li.textContent=instruction
        instructionlist.appendChild(li)
    })

}

function goBack() {
    // Show food selection
    document.getElementById('food-selection').classList.remove('hidden');
    
    // Hide recipe area
    document.getElementById('recipe-area').classList.add('hidden');
}



