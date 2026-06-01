const userJSON = `{
  "name": "Amina",
  "age": 23,
  "country": "Kenya",
  "hobbies": ["reading", "coding", "football"]
}`;
const userObj = JSON.parse(userJSON)
console.log(userObj.name)
console.log(userObj.country)
console.log(userObj.hobbies[1])

const companyJSON = `{
  "company": "TechCorp",
  "employees": [
    {
      "name": "Brian",
      "department": "Engineering"
    },
    {
      "name": "Sarah",
      "department": "Marketing"
    }
  ]
}`;

const companyObj =JSON.parse(companyJSON)
const employees = companyObj.employees
employees.forEach(employee => {
    console.log(`${employee.name} works in ${employee.department}`)
    
});
