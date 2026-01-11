const app = Vue.createApp({
  data() {
    return {
        url : 'https://github.com/SuLeiMin',
        showBooks:true,
        books :[
            {title :'The Last King',author :'TKK',image : 'src/assets/1.jpg'},
            {title :'Human Nature', author :'SLM', image : 'src/assets/2.jpg'},
            {title :'Human Nature', author :'SLM', image : 'src/assets/2.jpg'},
        ]
    }
  },
  methods: {
            toggleShowBooks(){
                this.showBooks = !this.showBooks
            },
            handleEvents(e){
                console.log(e,e.type)
 }          }
})

app.mount('#app')



/*
    showBooks :true,
      title: "The latest King",
      author: "TKK",
      age: 67
*/