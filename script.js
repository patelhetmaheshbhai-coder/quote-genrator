const qoutes = [
    {
       qoute: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.",
       author: "Albert Einstein" 
    },
    {
       qoute:"Be the change that you wish to see in the world.",
       author:"Mahatma Gandhi" 
    },
    {
        qoute:"Without music, life would be a mistake.",
        author:"Friedrich Nietzsche, Twilight of the Idols"
    },
    {
        qoute:"The opposite of love is not hate, it's indifference. The opposite of art is not ugliness, it's indifference. The opposite of faith is not heresy, it's indifference. And the opposite of life is not death, it's indifference.",
        author: "Elie Wiesel" 
    },
    {
        qoute:"Go to heaven for the climate and hell for the company",
        author:" Benjamin Franklin Wade"
    }
]
function generate(){
    let radomIndex = Math.floor(Math.random()*qoutes.length);
    document.getElementById("quote").innerText = qoutes[radomIndex].qoute;
    document.getElementById("author").innerText = quotes[radomIndex].author; 
}