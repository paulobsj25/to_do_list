

function Add()
{  
    let input = document.querySelector("input").value
    /*use o queryselector para selecionar o tipo de elemento a ser 
    trabalhado mais o value para pegar o que foi digitado*/
    let li = document.createElement("li")

    if (input !== "")/*se o valor do input não for nulo */
    {
        li.innerHTML = input + "<span onclick='deletar(this)'>❌</span>"
        document.querySelector("ul").appendChild(li)
        /*use o appendchild para criar um elemento dentro da tag selecionada no queryselector*/
       document.querySelector("input").value = "";

    console.log(li)
    }
    else
    {
       alert("Digite alguma tarefa") 
    }
}

function deletar(li){
    li.parentElement.remove()
}