let title = document.getElementById('title')
let price = document.getElementById('price')
let taxes = document.getElementById('taxes')
let ads = document.getElementById('ads')
let discount = document.getElementById('discount')
let total = document.getElementById('total')
let count = document.getElementById('count')
let category = document.getElementById('category')
let submit = document.getElementById('submit')

let searchInput = document.getElementById('search')
let searchTitle = document.querySelector('.searchTitle')
let searchCategory = document.querySelector('.searchCategory')

// console.log(title,price,taxes,ads,discount,total,count,category,submit)
let mode = 'create';
let searchMode = 'title';
//  متغير وهمي مساعد
let index;

function getTotal(){
    if (price.value){
        let result = (+price.value + +taxes.value + +ads.value)
        - +discount.value
        total.innerHTML = result
        total.style.background = '#040'
    }else{
        total.innerHTML = ''
        total.style.background = '#a00d02'
        
}

}
function clear(){
    inputs = [title, price, taxes, ads, discount, count, category]
    for (let i = 0; i < inputs.length; i++){
         inputs[i].value = ''
    }
    total.innerHTML = ''
    total.style.backgroundColor = '#a00d02'

}
//update
function updatePro(i){
    title.value = dataPro[i].title
    price.value = dataPro[i].price
    taxes.value = dataPro[i].taxes
    ads.value = dataPro[i].ads
    discount.value = dataPro[i].discount
    category.value = dataPro[i].category
    count.style.display = 'none'
    getTotal()
    submit.innerHTML = 'update'
    mode = 'update'
    index = i
    scroll({
        top:0,
        behavior: 'smooth',
    })

    
}

// search 
function getSearchMode(id){

    if (id == 'searchTitle'){
        searchMode = 'title'
       
    }
    else{
        searchMode = 'category'   
        
    }
    searchInput.focus()
    searchInput.value = ''
    showData()
  searchInput.placeholder = `search by ${searchMode}`
  
}

function searchData(value){
        let table = ''
        for (let i = 0; i< dataPro.length; i++){
            if (searchMode == 'title'){
    
                if (dataPro[i].title.includes(value.toLowerCase())){
                        table += `<tr>
                            <td>${i+1}</td>
                            <td>${dataPro[i].title}</td>
                            <td>${dataPro[i].price}</td>
                            <td>${dataPro[i].taxes}</td>
                            <td>${dataPro[i].ads}</td>
                            <td>${dataPro[i].discount}</td>
                            <td>${dataPro[i].total}</td>
                            <td>${dataPro[i].category}</td>
                            <td><button onclick="updatePro(${i})" id="update">update</button></td>
                            <td><button onclick="deletePro(${i})" id="delete">delete</button></td>
                        </tr>`
           
        }
    }     
     
            else if (searchMode == 'category'){
                if (dataPro[i].category.includes(value.toLowerCase())){
                    table += `<tr>
                        <td>${i+1}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxes}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].category}</td>
                        <td><button onclick="updatePro(${i})" id="update">update</button></td>
                        <td><button onclick="deletePro(${i})" id="delete">delete</button></td>
                    </tr>`         
    }
  }
}
    
    document.getElementById('tbody').innerHTML = table

}



function showData(){
    let table = ''

    for (let i =0; i<dataPro.length; i++){

        table += `<tr>
                <td>${i+1}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].total}</td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="updatePro(${i})" id="update">update</button></td>
                <td><button onclick="deletePro(${i})" id="delete">delete</button></td>
            </tr>`
       
        
    }
        document.getElementById('tbody').innerHTML = table

        deleteAllBtn = document.getElementById('deleteAll')

        if (dataPro.length> 0){
            deleteAllBtn.innerHTML = `
            <button onclick = "deleteAll()">Delete All (${dataPro.length})</button>`
        }
        else{deleteAllBtn.innerHTML = ''}
    
}

// delete all

function deleteAll(){
    dataPro.splice(0)
    localStorage.clear()
    showData()
}

// delete product
function deletePro(product){
    dataPro.splice(product, 1)
     localStorage.products = JSON.stringify(dataPro) 
    showData()
    

}


// create product
let dataPro;
if (localStorage.products != null){
    dataPro = JSON.parse(localStorage.products)
}else{
    dataPro = []
}

// create & update
submit.onclick = function() {
    
        let newPro = {
            title: title.value,
            price: price.value,
            taxes: taxes.value,
            ads: ads.value,
            discount: discount.value,
            total: total.innerHTML,
            count: count.value,
            category: category.value,
        
          };
        if (title.value != ''
        && price.value != '' 
        && category.value != '' 
        && newPro.count < 100 // java converts empty srings to 0 :/
        ){
        if (mode === 'create'){
          if (newPro.count > 1){
            for (let i= 0;i< +newPro.count; i++){
                dataPro.push(newPro)
                
            }
          }
          else { 
            dataPro.push(newPro)
            console.log(newPro.count < 100)
        }
        
    }
    else if (mode === 'update'){
        dataPro[index] = newPro
        submit.innerHTML = 'create'
        count.style.display = 'block' 
        mode = 'create'
        

    }
    localStorage.setItem('products', JSON.stringify(dataPro))  
    clear()
    showData()     

    }
        

        }

showData()


