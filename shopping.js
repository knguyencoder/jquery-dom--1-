$(document).ready(function () {
    let itemCount = 0;  
    let delButton = "<span class='del'>Remove</span>";

    $(".add").click(function () {
        itemCount++;

        if (itemCount > 0) {
            $("#empty").hide();
        }

        let itemName = $(this).attr("name");
        let itemID = $(this).attr("id");
        let cartLink = "<li class='cartItem' name='" + itemID + "'>" + itemName + " " + delButton + "</li>";

        $("#cart").append(cartLink);

        $(this).hide();
    }); 

    $("#cart").on("click", ".del", function () {
        var itemID = $(this).parent().attr("name");
        $(this).parent().remove();

        itemCount--;
        if (itemCount == 0) {
            $("#empty").show();
        }
        $("#" + itemID).show();
    });

    $("span.rating img").click(function () {
        $(this).nextAll("img").attr("src", "staroff.gif");
        $(this).attr("src", "staron.gif");
        $(this).prevAll("img").attr("src", "staron.gif");
    }); 


});