const button_element=document.querySelector(".button_element")
const expense_form=document.querySelector(".expense_form")
const cancel_button=document.querySelector(".cancel_button")
const save_button=document.querySelector(".save_button")
const expense_wrapper=document.querySelector(".expense_wrapper")
const no_expense=document.querySelector(".no_expense")




button_element.addEventListener("click",()=>{
    expense_form.classList.remove("hidden")

    no_expense.classList.add("hidden")
    button_element.classList.add("hidden")
})

cancel_button.addEventListener("click",()=>{
    expense_form.classList.add("hidden")
    loadExpenses()
    button_element.classList.remove("hidden")
})

expense_form.addEventListener('submit',async (event)=>{
    event.preventDefault()

    const newExpense={
        date:document.getElementById("date_input").value,
        amount:document.getElementById("amount_input").value,
        category:document.getElementById("selection_input").value,
        description:document.getElementById("description_input").value
    }
    


    if(newExpense.date && newExpense.amount && newExpense.category && newExpense.description){
        await fetch("http://localhost:3000/api/expense",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"},
            body:JSON.stringify(newExpense)
        })
    }
    loadExpenses()
    expense_form.reset()
    expense_form.classList.add("hidden")
    button_element.classList.remove("hidden")
})


expense_wrapper.addEventListener("click",async(event)=>{
    if(event.target.classList.contains("delete_button")){
        const id=event.target.closest(".expense_card").dataset.id

        await fetch(`http://localhost:3000/api/expense/${id}`,{method:"DELETE"})

        loadExpenses()
    }
})


async function loadExpenses(){
    try{
        const response=await fetch("http://localhost:3000/api/expense")
        const expenses=await response.json()
        console.log(expenses)
        expense_wrapper.innerHTML=""

        if(expenses.length>0){
            no_expense.classList.add("hidden")
            expenses.forEach(expense=>{
                const displayDate=expense.created_at? new Date(expense.created_at).toLocaleDateString():expense.date

                const expenseCard=`
                    <div class="expense_card" data-id="${expense.id}">
                        <div>
                            <h4>${expense.description}</h4>
                            <p>Category: ${expense.category}</p>
                            <small>${displayDate}</small>
                        </div>
                        <div>
                            <strong>$${expense.amount}</strong>
                            <button class="button delete_button">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `
                expense_wrapper.innerHTML+=expenseCard
            })
        }else{
            no_expense.classList.remove("hidden")
        }
    }catch(error){
        console.error(error)
        no_expense.classList.remove("hidden")
    }
}

document.addEventListener("DOMContentLoaded",loadExpenses)