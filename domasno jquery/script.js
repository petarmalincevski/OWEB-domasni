$(document).ready(function () {

    var kopce = '<td><button class="brisi">Избриши</button></td>';

    $("#myTable tr").append(kopce);

    function filtriraj() {

        var value = $("#myInput").val().trim().toLowerCase();
        var kolona = $("#kolona").val();
        var redovi = $("#myTable tr");

        var najdeni = redovi.filter(function () {

            var polinja = $(this).children("td");
            var tekst;

            if (kolona === "all") {

                tekst = polinja.eq(0).text() + " " +
                        polinja.eq(1).text() + " " +
                        polinja.eq(2).text();

            } else {

                tekst = polinja.eq(Number(kolona)).text();

            }

            return tekst.toLowerCase().indexOf(value) > -1;

        });

        redovi.hide();
        najdeni.show();

        $("#broj").text("Прикажани " + najdeni.length +
                        " од " + redovi.length);

        if (redovi.length === 0) {

            $("#nema").text("Нема контакти.");

        } else {

            $("#nema").text("Нема резултати за ова пребарување.");

        }

        $("#nema").toggle(najdeni.length === 0);

    }

    $("#myInput").on("input", filtriraj);

    $("#kolona").on("change", filtriraj);

    $("#iscisti").on("click", function () {

        $("#myInput").val("");
        $("#kolona").val("all");

        filtriraj();

    });

    $("#nov").on("click", function () {

        var otvorena = $(this).attr("aria-expanded") === "true";

        if (otvorena) {

            $(this).text("+ Нов контакт");
            $(this).attr("aria-expanded", "false");

            $("#forma").trigger("reset");

        } else {

            $(this).text("Откажи");
            $(this).attr("aria-expanded", "true");

        }

        $("#forma").stop(true, true).slideToggle(200);

    });

    $("#forma").on("submit", function (event) {

        event.preventDefault();

        var ime = $("#ime").val().trim();
        var prezime = $("#prezime").val().trim();
        var email = $("#email").val().trim();

        var red = $("<tr>");

        red.append($("<td>").text(ime));
        red.append($("<td>").text(prezime));
        red.append($("<td>").text(email));

        red.append(kopce);

        $("#myTable").append(red);

        $("#nov").trigger("click");
        $("#iscisti").trigger("click");

    });

    $("#myTable").on("click", ".brisi", function () {

        $(this).closest("tr").remove();

        filtriraj();

    });

    filtriraj();

});