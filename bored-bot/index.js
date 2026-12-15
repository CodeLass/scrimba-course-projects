document.getElementById("get-activity").addEventListener("click", function() {
  fetch("https://apis.scrimba.com/bored/api/activity")
    .then(response => response.json())
    .then(data => {
      document.getElementById("activity").textContent = data.activity
      document.body.classList.add('got-idea')
      setTimeout(() => {
        document.body.classList.remove('got-idea');
        document.getElementById('activity').textContent = 'Find something to do'
      }, 5000)
    })
})