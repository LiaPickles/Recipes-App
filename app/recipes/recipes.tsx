'use client'

import { useState } from "react"

export default function RecipeList (){
    const [recipes, setRecipes] = useState([
        {
            title: "chickpea curry"
        },
        {
            title: "lasagne"
        }
    ])
return (
    <div>
        {recipes.map((recipe, index) => 
        <div key={index}>
            {recipe.title}
        </div>
        )}
    </div>
)
}