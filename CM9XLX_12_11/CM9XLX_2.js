
$(document).ready(function()
{
    $("#load_data").click(function()
    {
        $("#area").html("");

        $("#area").append("<h2>TOKAJ HEGYALJA EGYETEM</h2>");

        $.getJSON("CM9XLX_orarend.json", function(data)
        {
            $("#area").append("<b>Cím:</b>");
            $("#area").append("&nbsp;" + data.CM9XLX_orarend.cim["iranyitoszam"]);
            $("#area").append("&nbsp;" + data.CM9XLX_orarend.cim["varos"]);
            $("#area").append("&nbsp;" + data.CM9XLX_orarend.cim["utca"]);

            $("#area").append("<b>Telefonszam</b><br><ul>");

            for(let i=0; i< data.CM9XLX_orarend[telefonszam].length; i++){
                $("#area").append("<i>"+data.CM9XLX_orarend[telefonszam][i].tipus +":&nbps;"+data.CM9XLX_orarend[telefonszam][i].szam + "</i>");
            }
            $("#area").append("</ul><br><br> THE, PTI órarend 2026 ősz<br><br><br>");

            for(let i=0; i<data.CM9XLX_orarend.ora.length; i++){
                $("#area").append("<br>Tárgy:</b>&nbsp;"+data.CM9XLX_orarend.ora[i].targy +"<br><br>");

                $("#area").append("<b>Időpont</b><br>&nbsp;Nap:&nbsp;" + data
                .CM9XLX_orarend.ora[i].idopont.nap + "<br>&nbsp;Tól:&nbsp;"+data.CM9XLX_orarend.ora[i].idopont.tol +"<br>&nbsp;Ig:&nbsp;" + data.CM9XLX_orarend.ora[i].idopotn.ig + "<br><br>");

                $("#area").append("<br>Helyszin:</b>&nbsp;"+data.CM9XLX_orarend.ora[i].helyszin +"<br><br>");

                $("#area").append("<br>Szak:</b>&nbsp;"+data.CM9XLX_orarend.ora[i].szak +"<br><br>");

                  $("#area").append("<br>Tipus:</b>&nbsp;"+data.CM9XLX_orarend.ora[i].tipus +"<br><br>");

                  $("#area").append("<hr>");

            }
        });
    });
});