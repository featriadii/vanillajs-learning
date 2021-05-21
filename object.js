const person = {
    firstName: "Michael",
    lastName : "Angelo",
    fullName : function() {
        return `${this.firstName} ${this.lastName}`;
    },
    weight: 60,
    height: 172,
    weightIdeal: function(){
        const heightMinus100 = this.height - 100
        return (heightMinus100 - (heightMinus100 * 10/100));
    },
    isGoodShape: function() {
        const weightIdeal = this.weightIdeal()
        if(weightIdeal - 5 > this.weight){
            return "you need more protein"
        } else if (weightIdeal + 5 < this.weight){
            return "you need a diet"
        } else {
            return "you are in a good shape"
        }
    }
}

console.log(person.fullName());
console.log(person.weightIdeal());
console.log(person.isGoodShape());

// const countries = {
//     ID: {
//         province: ["bali","jawa timur", "jawa tengah"],
//         city: ["singaraja", "gianyar", "negare", "badung"]
//     },
//     MY: {

//     }
// }

// console.log(countries?.TH?.province ?? "Not Found");