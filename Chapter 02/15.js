function fetchUserData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true;


      if (success) {
        resolve("User data loaded");
      } else {
        reject("Failed to load data");
      }
    }, 1500);
  });
}


fetchUserData()
  .then(data => console.log(data))
  .catch(error => console.error(error));
