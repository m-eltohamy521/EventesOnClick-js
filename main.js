

var add_text = document.querySelectorAll(".add-text");



for (var i = 0; i < add_text.length; i++){
    add_text[i].addEventListener("click", () => {
        var h2Tag = document.createElement("h2");
        var textH2Tag = document.createTextNode("Web developer");
        h2Tag.append(textH2Tag);
        document.body.append(h2Tag);
    });
}


