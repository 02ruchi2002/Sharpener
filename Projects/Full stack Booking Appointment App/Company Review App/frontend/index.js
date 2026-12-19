
const BASE_URL = 'http://localhost:3200/review'


function handleSubmit(event) {
   event.preventDefault();


      let reviewDetails = {
         companyName: event.target.companyName.value,
         pros: event.target.pros.value,
         cons: event.target.cons.value,
         rating: event.target.rating.value
      }
    

      axios.post(`${BASE_URL}/add`, reviewDetails)
         .then((resp) => {
            // showReview(resp.data)
            // getReviews();
            event.target.reset();
         }).catch((error) => {
            console.log(error)
         })

   }

function showReview(data) {
   const ul = document.getElementById('ul')

   const li = document.createElement('li')

   li.textContent = `Company Name: ${data.companyName}  Pros: ${data.pros}  Cons: ${data.cons}  Rating: ${data.rating}`

   ul.appendChild(li);
}


function getReviews() {
   axios.get(`${BASE_URL}/${document.getElementById('companyNameInput').value}`).then((resp) => {
      //   console.log(resp.data.data)
      resp.data.data.forEach((data) => {
         showReview(data)
      });
   }).catch((error) => {
      console.log(error)
   })
}

window.addEventListener('DOMContentLoaded', () => getReviews())