async function showUserData() {
  try {
    const data = await fetchUserData();
    console.log(data);
  } catch (error) {
    console.error("An error occurred:", error);
  }
}


showUserData();
