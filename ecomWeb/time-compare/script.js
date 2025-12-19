let form = document.querySelector("form");
let p = document.querySelector("p");
let user1 = document.querySelector("input.us1");
let user2 = document.querySelector("input.us2");
console.log(user2);

form.addEventListener("click", (e) => {
  e.preventDefault();
  let user1Age = Date.now() - parseDate(user1.value).getTime();
  let user2Age = Date.now() - parseDate(user2.value).getTime();
  if (user1Age > user2Age) {
    p.innerText = "user 1 is older then user 2";
  } else if (user1Age < user2Age) {
    p.innerText = "user 2 is older then user 1";
  }else{
    p.innerText = "both are same"
  }
});

function parseDate(userDob) {
  let [dateString, timeString] = userDob.split(" ");
  let [day, month, year] = dateString.split("/");
  let [hour, minutes] = timeString.split(":");
  return new Date(year, month, day, hour, minutes);
}
