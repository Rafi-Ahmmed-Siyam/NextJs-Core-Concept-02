import MealSearchInput from './Components/MealSearchInput';

const Meals = async ({ searchParams }) => {
   const { search } = await searchParams;
   console.log(search);

   const getMeals = async () => {
      try {
         const res = await fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
         );
         const data = await res.json();
         return data.meals;
      } catch (err) {
         console.log(err);
         return [];
      }
   };
   const meals = await getMeals();

   return (
      <div>
         <h2 className="font-bold text-2xl">This is meals page</h2>
         <MealSearchInput />
         <div className="grid grid-cols-4 gap-4 mt-8">
            {meals.map((meal) => (
               <div key={meal.idMeal}>
                  <h2 className="font-semibold text-lg">{meal.strMeal}</h2>
                  <p>{meal.strInstructions}</p>
               </div>
            ))}
         </div>
      </div>
   );
};

export default Meals;
<h2 className="font-bold text-2xl">This is meals page</h2>;
