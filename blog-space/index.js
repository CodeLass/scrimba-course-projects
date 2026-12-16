fetch('https://apis.scrimba.com/jsonplaceholder/posts')
    .then (res => res.json())
    .then (data => {
        const postsArr = data.slice(0, 5)
        let html = ''
        for (let post of postsArr) {
            html += `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
                <hr />
            `
        }

        document.getElementById('blog-list').innerHTML = html;
    })

const form = document.getElementById('new-post')

form.addEventListener('submit', (e) => {
    e.preventDefault()
    const postTitle = document.getElementById('post-title').value 
    const postBody = document.getElementById('post-body').value
    const data = {
        title: postTitle,
        body: postBody
    }

    const options = {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            'Content-Type': 'application/json'
        }
    }

    fetch('https://apis.scrimba.com/jsonplaceholder/posts', options)
        .then (res => res.json())
        .then (post => {
            const blogList = document.getElementById('blog-list')
            let html = blogList.innerHTML

            html = `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
                <hr />
                ${blogList.innerHTML}
            ` 

            blogList.innerHTML = html
        })
    form.reset()
})