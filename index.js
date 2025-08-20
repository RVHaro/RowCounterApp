
const incrementBtn = document.getElementById('increment-btn')
const saveBtn = document.getElementById('save-btn')
const countEl = document.getElementById('count-el')/* Donde se ve el aumento de vueltas, comienza en 0*/
const saveEl = document.getElementById('save-el') /* Donde se guardan las vueltas*/


let count = 0 /*Variable donde se realiza la cuenta. Vinculada a countEl */


incrementBtn.addEventListener('click',function(){
     count += 1 /* Toma la varible count que esta en 0 y la aumenta en 1 cada vez que se hace click en incrementBtn */
     countEl.textContent = count /*Hace visible el aumento de vueltas*/
} )

saveBtn.addEventListener('click', function(){
    let saveEnt= count + '-' /*Nueva variable donde se guardaran las vueltas cada ves que se presione saveBtn*/
    saveEl.textContent += saveEnt /*Hace visible el guardado de vueltas(Previous entries)*/
    countEl.textContent = 0 /*Hace que el contador vuelva a 0 despues de guardar la vuelta*/
    count= 0 /*Hace que el count comience a contar desde 0 nuevamente y no desde el ultimo valor guardado en previous entries*/

} )