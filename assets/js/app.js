
let employeeArr = [
    {
        empId: 1,
        empName: "Rahul Sharma",
        empEmail: "rahul@gmail.com",
        empContact: "9876543210",
        empDepartment: "IT",
        empSalary: 30000,
        empDate: "2025-01-15"
    },
    {
        empId: 2,
        empName: "Priya Patil",
        empEmail: "priya@gmail.com",
        empContact: "9876543211",
        empDepartment: "HR",
        empSalary: 25000,
        empDate: "2025-02-10"
    },
    {
        empId: 3,
        empName: "Aman Verma",
        empEmail: "aman@gmail.com",
        empContact: "9876543212",
        empDepartment: "Finance",
        empSalary: 35000,
        empDate: "2025-03-05"
    },
    {
        empId: 4,
        empName: "Sneha Joshi",
        empEmail: "sneha@gmail.com",
        empContact: "9876543213",
        empDepartment: "Marketing",
        empSalary: 28000,
        empDate: "2025-04-20"
    }
];
const empform=document.getElementById('empForm')
const nameControl=document.getElementById('empName')
const emailControl=document.getElementById('empEmail')
const contactControl=document.getElementById('empContact')
const departmentControl=document.getElementById('empDepartment')
const  salaryControl=document.getElementById('empSalary')
const dateControl=document.getElementById('empDate')
const submitbtn= document.getElementById('submitBtn')
const updatebtn =document.getElementById('updateBtn')
const Container=document.getElementById('employeeContainer')

// Read
function createtable(arr){
    let result='';
    arr.forEach((emp,i)=>{
        result+=`<tr id="${emp.empId}">
        <td>${i+1}</td>
        <td>${emp.empName}</td>
        <td>${emp.empEmail}</td>
        <td>${emp.empContact}</td>
        <td>${emp.empDepartment}</td>
        <td>${emp.empSalary}</td>
        <td>${emp.empDate}</td>

        <td>
        <button class="btn btn-sm btn-outline-info" data-id="${emp.empId}" onclick="onEdit(this)">
        <i class="fa-solid fa-pen-to-square"></i>
        </button>
        </td>

        <td>
        <button class="btn btn-sm btn-outline-danger" data-id="${emp.empId}"
         onclick="onRemove(this)">
        <i class="fa-solid fa-trash"></i>
        </button>
        </td>
        </tr>   
        
        
        
        `
        
    })

    employee.innerHTML=result;
}
createtable(employeeArr);

// create
function onemployeeAdd(eve){
    eve.preventDefault();

    let empObj={
        empName:nameControl.value,
        empEmail:emailControl.value,
        empContact:contactControl.value,
        empDepartment:departmentControl.value,
        empSalary:salaryControl.value,
        empDate:dateControl.value,
        empId:crypto.randomUUID()

    }
    console.log(empObj)
    employeeArr.push(empObj)
    createtable(employeeArr)
    empform.reset();
    swal.fire({
            title:`New employee Added`,
            icon:"success",
            timer:3000,
            showConfirmButton:false

        })

}
// Edit
function onEdit(ele){
    let Edit_ID=ele.getAttribute('data-id')
    console.log(Edit_ID)
    let Edit_Obj=employeeArr.find(e=>{return e. empId == Edit_ID})
    console.log(Edit_Obj)
        nameControl.value=Edit_Obj.empName,
        emailControl.value=Edit_Obj.empEmail
        contactControl.value=Edit_Obj.empContact
        departmentControl.value=Edit_Obj.empDepartment
        salaryControl.value=Edit_Obj.empSalary
        dateControl.value=Edit_Obj.empDate
empform.setAttribute('edit-id',Edit_ID);
submitbtn.classList.add('d-none')
updatebtn.classList.remove('d-none')


    
}

// update
function onempUpdate(){
    let update_ID=empform.getAttribute('edit-id');
    let update_Obj={
        empId:update_ID,
         empName:nameControl.value,
        empEmail:emailControl.value,
        empContact:contactControl.value,
        empDepartment:departmentControl.value,
        empSalary:salaryControl.value,
        empDate:dateControl.value,


    
    }
    let getIndex=employeeArr.findIndex(e=>{
        return e.empId == update_ID
    })
    employeeArr[getIndex]=update_Obj
    empform.reset()
    submitbtn.classList.remove('d-none')
    updatebtn.classList.add('d-none')
    empform.removeAttribute('edit-id')
    console.log(update_Obj)

    createtable(employeeArr)

    swal.fire({
        title:"Employee Updated!!",
        icon:"success",
        timer:2000,
        showConfirmButton:false
    })

}

// remove
function onRemove(ele){
    let getconfirm=confirm('Are you sure?')
    if(getconfirm){
        let REMOVE_ID=ele.getAttribute('data-id');
        let removeIndex=employeeArr.findIndex(e=> e.empId == REMOVE_ID)
        employeeArr.splice(removeIndex,1)
        console.log(employeeArr)

        createtable(employeeArr)

    }

    swal.fire({
        title:"Employee Deleted!",
        icon:"success",
        timer:3000,
        showConfirmButton:false
        
    })

}
empform.addEventListener('submit',onemployeeAdd)
updatebtn.addEventListener('click',onempUpdate)
