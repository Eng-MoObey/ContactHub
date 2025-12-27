


// Form Inputs
var formSection = document.getElementById('formSection')
var imgPath = document.getElementById('avatarInput')

var fullName = document.getElementById('fullName')

var phoneNum = document.getElementById('phoneNum')

var emailAddress = document.getElementById('emailAddress')

var address = document.getElementById('address')
var selectGroup = document.getElementById('selectGroup')
var notes = document.getElementById('note')
var favorites = document.getElementById('favorites')
var emergency = document.getElementById('emergency')


var errorMsgName = document.getElementById('errorMsgName')
var errorMsgPhone = document.getElementById('errorMsgPhone')
var errorMsgEmail = document.getElementById('errorMsgEmail')


var currnetDetails;

// Form Buttons

var btnAdd = document.getElementById('btnAdd')
var btnUpdate = document.getElementById('btnUpdate')



// Main Section

var totalNum = document.getElementById('totalNum')
var contactNum = document.getElementById('contactNum')
var favNum = document.getElementById('favNum')
var emrcyNum = document.getElementById('emrcyNum')
var favContainer = document.getElementById('favContainer')
var emrcyContainer = document.getElementById('emrcyContainer')
var searchContact = document.getElementById('searchContact')


// Contact Details
var contactDisplay = document.getElementById('contactDisplay')
var contactDetails = JSON.parse(localStorage.getItem('details')) || [];
var arrOfFav = []


// Lables

var cirFav = '<div id="cirFav" class="cir-fav"><i style="color: white; font-size: 8px !important;" class="fa-solid fa-star fa-2xs"></i></div>'
var cirEmrcy = '<div id="cir-emrcy" class="cir-emrcy"><i style="color: white; font-size: 8px !important;" class="fa-solid fa-heart-pulse fa-2xs"></i></div>'



showContact()
emptyMsg()
dynamicTotal()
dynamicContacts()




// Validation


// Name ######################################

fullName.addEventListener('input' , function(){
    var regex = /^[a-zA-Z\s]+$/;
     var value = this.value;


    if (value === "") {
    clearErrorName();
    return;
  }

   if (!regex.test(value)) {
    showErrorName("Name should contain only letters and spaces (2-50 characters)");
  } else {
    clearErrorName();
  }
})


function showErrorName(message) {

  fullName.style.border = "2px solid red";
  fullName.style.marginBottom = "8px"
  fullName.style.outline = "none";


  errorMsgName.textContent = message;
  errorMsgName.style.color = "red";
  errorMsgName.style.fontSize = "13px";
  errorMsgName.style.marginTop = "4px";
}

function clearErrorName() {

  fullName.style.border = "2px solid #ccc";
  fullName.style.marginBottom = "20px"


  errorMsgName.textContent = "";
}


// Phone Number ##########################################

phoneNum.addEventListener('input' , function(){
    var regex = /^01[0125][0-9]{8}$/;
     var value = this.value;


    if (value === "") {
    clearErrorPhone();
    return;
  }

   if (!regex.test(value)) {
    showErrorPhone("Please enter a valid Egyptian phone number");
  } else {
    clearErrorPhone();
  }
})


function showErrorPhone(message) {

  phoneNum.style.border = "2px solid red";
  phoneNum.style.marginBottom = "8px"
  phoneNum.style.outline = "none";


  errorMsgPhone.textContent = message;
  errorMsgPhone.style.color = "red";
  errorMsgPhone.style.fontSize = "13px";
  errorMsgPhone.style.marginTop = "4px";
}

function clearErrorPhone() {

  phoneNum.style.border = "2px solid #ccc";
  phoneNum.style.marginBottom = "20px"


  errorMsgPhone.textContent = "";
}


// Email #############################################


emailAddress.addEventListener('input' , function(){
    var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
     var value = this.value;


    if (value === "") {
    clearErrorEmail();
    return;
  }

   if (!regex.test(value)) {
    showErrorEmail("Please enter a valid email address");
  } else {
    clearErrorEmail();
  }
})


function showErrorEmail(message) {

  emailAddress.style.border = "2px solid red";
  emailAddress.style.marginBottom = "8px"
  emailAddress.style.outline = "none";


  errorMsgEmail.textContent = message;
  errorMsgEmail.style.color = "red";
  errorMsgEmail.style.fontSize = "13px";
  errorMsgEmail.style.marginTop = "4px";
}

function clearErrorEmail() {

  emailAddress.style.border = "2px solid #ccc";
  emailAddress.style.marginBottom = "20px"


  errorMsgEmail.textContent = "";
}


// ADD details of contacts to localstorage


function addDetails() {

  // 🔴 Validation
  if (!fullName.value.trim()) {

    Swal.fire({
      icon: 'error',
      title: 'Missing Name',
      text: 'Please enter a name for the contact!'
    });

   if(!phoneNum.value.trim()){
     Swal.fire({
      icon: 'error',
      title: 'Missing Phone',
      text: 'Please enter phone number!'
    });
  }


    return; 
  }

  
  var details = {
    name: fullName.value,
    phone: phoneNum.value,
    email: emailAddress.value,
    address: address.value,
    note: notes.value,
    group: selectGroup.value,
    inFavorites: addCheckBoxFavValue(),
    inEmergency: addCheckBoxEmercyValue(),
    emergencyLable: '',
    favLable: ''
  };

  contactDetails.push(details);
  addfavLable(contactDetails);
  addEmergencyLable(contactDetails);
  localStorage.setItem('details', JSON.stringify(contactDetails));

  showContact();
  addEmail()
  addAddress()
  addGroupName()
  displayFavoritesSection();
  displayEmergencySection();
  clearInputs();
  dynamicTotal();
  dynamicContacts();

  document.getElementById('formSection').style.display = 'none';

Swal.fire({
  position: "center",
  icon: "success",
  title: "Added",
  text: "Contact Has Been Added Succesfully",
  showConfirmButton: false,
  timer: 1500
});
}




// CheckBox Values

function addCheckBoxFavValue() {
  if (favorites.checked) {

    return true
  } else {
    return false
  }

}


function addCheckBoxEmercyValue() {
  if (emergency.checked) {
    return true
  } else {
    return false
  }
}



// Set Fav Lable

function addfavLable(contactDetails) {
  for (var i = 0; i < contactDetails.length; i++) {
    if (contactDetails[i].inFavorites === true) {
      contactDetails[i].favLable = cirFav
    } else {
      contactDetails[i].favLable = '';
    }
  }
  localStorage.setItem('details' , JSON.stringify(contactDetails))
}


function addEmergencyLable(contactDetails) {
  for (var i = 0; i < contactDetails.length; i++) {
    if (contactDetails[i].inEmergency === true) {
      contactDetails[i].emergencyLable = cirEmrcy

    } else {
      contactDetails[i].emergencyLable = '';
    }
  }
  localStorage.setItem('details' , JSON.stringify(contactDetails))
}




// Display Contacts
function showContact() {



  var box = '';
  var index = contactDetails.length

  for (var i = 0; i < contactDetails.length; i++) {


    var charName = new String(contactDetails[i].name).charAt(0).toUpperCase()

    box += `<div class="col-12 col-sm-6 mb-3 contact-display">
                      <div class="contact-wrapper shadow-sm">
                                  
                        <div class="contact-card">
                          <div class="d-flex align-items-center gap-3">
                            <div id="logoPlace" class="contact-logo  fw-semibold">${charName}
                            <div id="favLable${contactDetails.indexOf(contactDetails[i])}">${contactDetails[i].favLable}</div>
                            <div id="emergencyLable${contactDetails.indexOf(contactDetails[i])}">${contactDetails[i].emergencyLable}</div>
                            
                            </div>


                            <div>
                              <h3 class="ph-name fw-semibold mb-1">${contactDetails[i].name}</h3>
                              <div class="d-flex align-items-center gap-2">
                                <div class="phone-logo"><i style="color: #155dfc;" class="fa-solid fa-phone fa-2xs"></i>
                                </div><span class="small-content">${contactDetails[i].phone}</span>
                              </div>
                            </div>
                          </div>

                           <div id="addressPart${contactDetails.indexOf(contactDetails[i])}">
                         
                          </div>


                          <div id="statePart${contactDetails.indexOf(contactDetails[i])}" class="mt-2 d-flex align-items-center gap-1">
                            
                            <div id="emergencyState${contactDetails.indexOf(contactDetails[i])}"></div>
                          </div>
                        </div>

                        <div class="end-card">
                          <div class="d-flex justify-content-between align-items-center">

                            <div class="d-flex align-items-center gap-2">
                              <a href="tel:${contactDetails[i].phone}" class="call-btn text-decoration-none fa-sm"><i
                                  style="color: #009966;" class="fa-solid fa-phone"></i></a>
                              <button onclick="emailContact()" class="btn email-btn"><i style="color: #7f22fe;"
                                  class="fa-solid fa-envelope fa-sm"></i></button>
                            </div>


                             <div class="d-flex align-items-center gap-1">
                              <button id="selectFavorites${contactDetails.indexOf(contactDetails[i])}" onclick="selectFavoritesLable(${contactDetails.indexOf(contactDetails[i])})" class="btn fav-btn" data-index="${contactDetails.indexOf(contactDetails[i])}"><i style="color: #ffb900;" class="fa-solid fa-star fa-sm"></i></button>
                              <button style="display:none;" id="unSelectFavorites${contactDetails.indexOf(contactDetails[i])}" onclick="unSelectFavoritesLable(${contactDetails.indexOf(contactDetails[i])})" class="btn fav-btn2"><i style="color: #99a1af;" class="fa-regular fa-star fa-sm"></i></button>


                              <button  id="selectEmergency${contactDetails.indexOf(contactDetails[i])}" onclick="selectEmergencyLable(${contactDetails.indexOf(contactDetails[i])})" class="btn emrcy-btn"><i style="color: #ff2056;" class="fa-solid fa-heart-pulse fa-sm"></i></button>
                              <button style="display:none;" id="unSelectEmergency${contactDetails.indexOf(contactDetails[i])}" onclick="unSelectEmergencyLable(${contactDetails.indexOf(contactDetails[i])})" class="btn emrcy-btn2"><i style="color: #99a1af;" class="fa-regular fa-heart fa-sm"></i></button>


                              <button onclick="selectedDetails(${contactDetails.indexOf(contactDetails[i])})" class="btn update-btn"><i style="color: #6a7282;" class="fa-solid fa-pen fa-sm"></i></button>
                              <button onclick="deleteDetails(${contactDetails.indexOf(contactDetails[i])})"  class="btn delete-btn"><i style="color: #6a7282;" class="fa-solid fa-trash fa-sm"></i></button>
                             </div>
                          </div>
                        </div>

                      </div>
                    </div>`;

  }

  contactDisplay.innerHTML = box;

 addEmail()
  addAddress()
  addGroupName()
  btnfavState()
  btnEmergencyState()
  displayFavoritesSection()
  displayEmergencySection()
}

function addEmail(){
  for(var i = 0 ; i < contactDetails.length; i++){
    if(contactDetails[i].email !== ""){
      var emailAddress = `  <div  class="d-flex align-items-center gap-2 mt-3">
                            <div class="email-logo"><i style="color: #7f22fe;" class="fa-solid fa-envelope fa-2xs"></i>
                            </div><span class="small-content">${contactDetails[i].email}</span>
                          </div>
                        `

    document.getElementById(`addressPart${contactDetails.indexOf(contactDetails[i])}`).innerHTML +=  emailAddress                  
 }else{
    document.getElementById(`addressPart${contactDetails.indexOf(contactDetails[i])}`).innerHTML += ''
  }
  

} 

localStorage.setItem('details' , JSON.stringify(contactDetails))
}


function addAddress(){
for(var i = 0 ; i < contactDetails.length; i++){
   if(contactDetails[i].address !== ""){
          var address = `  
                          <div class="d-flex align-items-center gap-2 mt-2">
                            <div class="address-logo"><i style="color: #009966;"
                                class="fa-solid fa-location-dot fa-2xs"></i></div><span class="small-content">${contactDetails[i].address}</span>
                          </div>`

          document.getElementById(`addressPart${contactDetails.indexOf(contactDetails[i])}`).innerHTML +=  address                
  }else{
    document.getElementById(`addressPart${contactDetails.indexOf(contactDetails[i])}`).innerHTML += ''
  }
  

} 

localStorage.setItem('details' , JSON.stringify(contactDetails))
}


function addGroupName(){
for(var i = 0 ; i < contactDetails.length; i++){
   if(contactDetails[i].group !== ""){
    var groupName = `<div><span class="group-state me-2">${contactDetails[i].group}</span></div>`

    document.getElementById(`statePart${contactDetails.indexOf(contactDetails[i])}`).innerHTML +=  groupName 
  }else{
    document.getElementById(`statePart${contactDetails.indexOf(contactDetails[i])}`).innerHTML += ''
  }
  

} 

localStorage.setItem('details' , JSON.stringify(contactDetails))
}

// EmptyMassage
function emptyMsg() {

  if (contactDetails.length == 0) {
    document.getElementById('contactDisplay').innerHTML += `<div class="msg-contact mb-sm-5 mb-lg-0">
                      <div class="d-flex justify-content-center align-items-center flex-column text-center">
                        <div class="icon-contact mb-3"><i style="color: #d1d5dc;"
                            class="fa-solid fa-address-book fa-2xl"></i></div>
                        <div>
                          <p class="mb-0 msg-p1">No contacts found</p>
                          <p class="mb-0 msg-p2">Click "Add Contact" to get started</p>
                        </div>
                      </div>
                    </div>`
  }

}


// Email Link
function emailContact() {
  window.location.href = `mailto:${contactDetails.email}`
}


// Clear Inputs
function clearInputs() {
  fullName.value = ''
  phoneNum.value = ''
  emailAddress.value = ''
  address.value = ''
  notes.value = ''
  selectGroup.value = ''
  favorites.checked = false
  emergency.checked = false
}


// Control Contact
function selectedDetails(index) {

  btnAdd.style.display = 'none'
  btnUpdate.style.display = 'block'

  currnetDetails = index;

  var sameDetails = contactDetails[index]
  fullName.value = sameDetails.name
  phoneNum.value = sameDetails.phone
  emailAddress.value = sameDetails.email
  address.value = sameDetails.address
  notes.value = sameDetails.note
  selectGroup.value = sameDetails.group
  favorites.checked = sameDetails.inFavorites
  emergency.checked = sameDetails.inEmergency

  formSection.style.display = 'block'
}

// Update Contact
function updateDetails() {
  btnAdd.style.display = 'block'
  btnUpdate.style.display = 'none'


  var details = {
    name: fullName.value,
    phone: phoneNum.value,
    email: emailAddress.value,
    address: address.value,
    note: notes.value,
    group: selectGroup.value,
    inFavorites: addCheckBoxFavValue(),
    inEmergency: addCheckBoxEmercyValue(),
    emergencyLable: '',
    favLable: ''

  };

  contactDetails.splice(currnetDetails, 1, details);
  localStorage.setItem('details', JSON.stringify(contactDetails));

  showContact();
  clearInputs()
  dynamicTotal();
  dynamicContacts();

  document.getElementById('formSection').style.display = 'none'

}

// Delete Contact
function deleteDetails(index) {
  contactDetails.splice(index, 1)
  showContact();
  localStorage.setItem('details', JSON.stringify(contactDetails))
  emptyMsg();
  dynamicTotal();
  dynamicContacts();
}








// saveContacts In Containers



// Favorites



function displayFavoritesSection() {
  var favBox = '';
  var favCount = 0;
  for (var i = 0; i < contactDetails.length; i++) {



    if (contactDetails[i].inFavorites) {
      favCount++;
      
      var charName = new String(contactDetails[i].name).charAt(0).toUpperCase()


      favBox += `<div class="col-12 col-md-6 col-lg-12 card-fav" data-index="${contactDetails.indexOf(contactDetails[i])}" >
                      <a href="tel:${contactDetails[i].phone}" class="text-decoration-none d-flex justify-content-between align-items-center fav-container-bg">
                        <div class="d-flex align-items-center gap-1">
                          <div class="fav-container">${charName}</div>
                        <div>
                          <h4 class="fav-name mb-0">${contactDetails[i].name}</h4>
                          <p class="fav-num mb-0">${contactDetails[i].phone}</p>
                        </div>
                        </div>

                        <div>
                          <div class="fav-icon"><i style="color: #009966;" class="fa-solid fa-phone fa-2xs"></i></div>
                        </div>
                      </a>
                    </div>`;

                    
                
                 
                  
    }else if(contactDetails[i].inFavorites !== true){
      var card = document.querySelector('.card-fav[data-index="' + contactDetails.indexOf(contactDetails[i]) + '"]')
    }

    
     
  }

 

  if (favCount == 0) {
    favContainer.innerHTML = `   <div class="text-center para-div">
                  <p class="mb-0 fs-c9">No favorites yet</p>
                </div>`;
    favNum.innerText = favCount

  } else {
    favContainer.innerHTML = favBox;
    favNum.innerText = favCount
  }

return card
}





// Emergency






function displayEmergencySection() {
  var emrcyBox = '';
  var emergencyCount = 0;

  for (var i = 0; i < contactDetails.length; i++) {
    if (contactDetails[i].inEmergency) {
      emergencyCount++;

      var charName = new String(contactDetails[i].name).charAt(0).toUpperCase()


      emrcyBox += `<div class="col-12 col-md-6 col-lg-12 card-emrcy"  data-index="${contactDetails.indexOf(contactDetails[i])}">
                
                      <a href="tel:${contactDetails[i].phone}" class="text-decoration-none d-flex justify-content-between align-items-center emrcy-container-bg">
                        <div class="d-flex align-items-center gap-1">
                          <div class="fav-container">${charName}</div>
                        <div>
                          <h4 class="fav-name mb-0">${contactDetails[i].name}</h4>
                          <p class="fav-num mb-0">${contactDetails[i].phone}</p>
                        </div>
                        </div>

                        <div>
                          <div class="emrcy-icon"><i style="color: #ec003f;" class="fa-solid fa-phone fa-2xs"></i></div>
                        </div>
                      </a>
                    </div>`;

      var emergencyState = `<span id="card-check" class="card-checked"><i style="color: #ff2056; font-size: 10px !important;" class="fa-solid fa-heart-pulse me-1"></i>Emergency</span>`
      document.getElementById(`emergencyState${contactDetails.indexOf(contactDetails[i])}`).innerHTML = emergencyState


    }else if(contactDetails[i].inEmergency !== true){
      var card = document.querySelector('.card-emrcy[data-index="' + contactDetails.indexOf(contactDetails[i]) + '"]')
    }

  }

  if (emergencyCount == 0) {
    emrcyContainer.innerHTML = `<div class="bg-white emcy-half">
                <div class="text-center para-div">
                  <p class="mb-0 fs-c9">No emergency contacts</p>
                </div>
              </div>`;
    emrcyNum.innerText = emergencyCount

  } else {
    emrcyContainer.innerHTML = emrcyBox;
    emrcyNum.innerText = emergencyCount
  }


}









// Control Fav Lable





function btnfavState() {
  for (var i = 0; i < contactDetails.length; i++) {
    if (contactDetails[i].inFavorites === true) {
      document.getElementById(`selectFavorites${i}`).style.display = 'flex'
      document.getElementById(`unSelectFavorites${i}`).style.display = 'none'
    } else {
      document.getElementById(`selectFavorites${i}`).style.display = 'none'
      document.getElementById(`unSelectFavorites${i}`).style.display = 'flex'
    }
  }
}

function selectFavoritesLable(index) {
  document.getElementById(`favLable${index}`).innerHTML = cirFav
  document.getElementById(`favLable${index}`).style.display = 'none'


  document.getElementById(`selectFavorites${index}`).style.display = 'none'
  document.getElementById(`unSelectFavorites${index}`).style.display = 'flex'

 
  var card = document.querySelector('.card-fav[data-index="' + index + '"]');
  
 
 if(contactDetails[index].inFavorites === true){
  contactDetails[index].inFavorites = false
  favContainer.innerHTML -=  displayFavoritesSection()
  addfavLable(contactDetails)
  card.classList.add('d-none')
 }
 
displayFavoritesSection()
 
   
  
  localStorage.setItem('details' , JSON.stringify(contactDetails))


}

function unSelectFavoritesLable(index) {
  document.getElementById(`favLable${index}`).innerHTML = cirFav
  document.getElementById(`favLable${index}`).style.display = 'block'


  document.getElementById(`selectFavorites${index}`).style.display = 'flex'
  document.getElementById(`unSelectFavorites${index}`).style.display = 'none'


 
  var card = document.querySelector('.card-fav[data-index="' + index + '"]');

 if(contactDetails[index].inFavorites !== true){
    contactDetails[index].inFavorites = true
    favContainer.innerHTML +=  displayFavoritesSection()
    addfavLable(contactDetails)
  }else{
     card.classList.remove('d-none')
  }


  displayFavoritesSection()
 
  localStorage.setItem('details' , JSON.stringify(contactDetails))
}






// Control Emergency Lable






function btnEmergencyState() {
  for (var i = 0; i < contactDetails.length; i++) {
    if (contactDetails[i].inEmergency === true) {
      document.getElementById(`selectEmergency${i}`).style.display = 'flex'
      document.getElementById(`unSelectEmergency${i}`).style.display = 'none'
    } else {
      document.getElementById(`selectEmergency${i}`).style.display = 'none'
      document.getElementById(`unSelectEmergency${i}`).style.display = 'flex'
    }
  }
}


function selectEmergencyLable(index) {
  document.getElementById(`emergencyLable${index}`).innerHTML = cirEmrcy
  document.getElementById(`emergencyLable${index}`).style.display = 'none'


  document.getElementById(`selectEmergency${index}`).style.display = 'none'
  document.getElementById(`unSelectEmergency${index}`).style.display = 'flex'
  document.getElementById(`emergencyState${index}`).style.display = 'none'

   var card = document.querySelector('.card-emrcy[data-index="' + index + '"]');
  
 
 if(contactDetails[index].inEmergency === true){
  contactDetails[index].inEmergency = false
  emrcyContainer.innerHTML -=  displayEmergencySection()
  addEmergencyLable(contactDetails)
  card.classList.add('d-none')
 }
 
displayEmergencySection()

   
  
  localStorage.setItem('details' , JSON.stringify(contactDetails))

}

function unSelectEmergencyLable(index) {
  document.getElementById(`emergencyLable${index}`).innerHTML = cirEmrcy
  document.getElementById(`emergencyLable${index}`).style.display = 'block'

  document.getElementById(`selectEmergency${index}`).style.display = 'flex'
  document.getElementById(`unSelectEmergency${index}`).style.display = 'none'
  document.getElementById(`emergencyState${index}`).style.display = 'block'

 var card = document.querySelector('.card-emrcy[data-index="' + index + '"]');

 if(contactDetails[index].inEmergency !== true){
    contactDetails[index].inEmergency = true
    emrcyContainer.innerHTML +=  displayEmergencySection()
    addEmergencyLable(contactDetails)
  }else{
     card.classList.remove('d-none')
  }


  displayEmergencySection()

localStorage.setItem('details' , JSON.stringify(contactDetails))
}


// Display Form Buttons

function openForm() {
  formSection.style.display = 'block'
}

function closeForm() {
  formSection.style.display = 'none'
}










// Main Section ############################################



// Dynamic Numbers

function dynamicTotal() {
  totalNum.innerText = contactDetails.length
}

function dynamicContacts() {
  contactNum.innerText = contactDetails.length
}


var contactCards = document.querySelectorAll('.contact-display')

searchContact.addEventListener('input', function(e){
var searchText = this.value.toLowerCase().trim();

contactCards.forEach(function (card){
var cardText = card.textContent.toLowerCase();

  if (cardText.includes(searchText)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }


})

})

