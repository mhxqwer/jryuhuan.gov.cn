document.writeln("<style>");
document.writeln("        * {");
document.writeln("            margin: 0;");
document.writeln("            padding: 0;");
document.writeln("            box-sizing: border-box;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .fl {");
document.writeln("            float: left;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .fr {");
document.writeln("            float: right;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .cf:after {");
document.writeln("            display: block;");
document.writeln("            content: \'\';");
document.writeln("            height: 0;");
document.writeln("            visibility: hidden;");
document.writeln("            clear: both;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .cf {");
document.writeln("            zoom: 1;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .xixi,");
document.writeln("        .yybb .xixi_dj {");
document.writeln("            position: fixed;");
document.writeln("            top: 71%;");
document.writeln("            right: 8%;");
document.writeln("            transform: translate(-50%, -50%);");
document.writeln("            width: 100px;");
document.writeln("            height: 100px;");
document.writeln("            border-radius: 50%;");
document.writeln("            /* padding-top: 57px; */");
document.writeln("            color: #0095ff !important;");
document.writeln("            font-size: 20px !important;");
document.writeln("            text-align: center;");
document.writeln("            box-sizing: border-box;");
document.writeln("            background: #ffffff;");
document.writeln("            box-shadow: 0px 4px 12px 0px rgba(0, 0, 0, 0.1);");
document.writeln("            padding-top: 15px;");
document.writeln("            line-height: 0;");
document.writeln("            transition: .3S;");
document.writeln("cursor: pointer;");
document.writeln("z-index: 9999;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .xixi:hover {");
document.writeln("            background-image: linear-gradient(180deg, #2DA2FF 0%, #1391FD 100%);");
document.writeln("            color: #ffffff !important;");
document.writeln("            box-shadow: 0px 4px 12px 0px rgba(20, 146, 255, 0.35);");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .xixi_img {");
document.writeln("            width: 26px !important;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .xixi_img_dj {");
document.writeln("            width: 29.5px !important;");
document.writeln("            padding-top: 3.75px;");
document.writeln("            margin-bottom: 10px;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .xixi_dj {");
document.writeln("            display: none;");
document.writeln("            background-image: linear-gradient(180deg, #2DA2FF 0%, #1391FD 100%);");
document.writeln("            color: #ffffff !important;");
document.writeln("            box-shadow: 0px 4px 12px 0px rgba(20, 146, 255, 0.35);");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .play_box {");
document.writeln("            position: relative;");
document.writeln("            top: -184%;");
document.writeln("            right: -50%;");
document.writeln("            transform: translate(-50%, -50%);");
document.writeln("            width: 190px;");
document.writeln("            height: 140px;");
document.writeln("            background: url(//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3096/site/picture/1476/2105201016499177799.png) no-repeat center top;");
document.writeln("            background-size: 190px 140px;");
document.writeln("            padding: 20px 25px 20px;");
document.writeln("            box-sizing: border-box;");
document.writeln("cursor: default;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .play_box_item {");
document.writeln("            width: 55px;");
document.writeln("            color: #fff;");
document.writeln("            font-size: 16px !important;");
document.writeln("            color: #666666;");
document.writeln("            line-height: 0;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .play_box_item_one {");
document.writeln("            width: 55px;");
document.writeln("            height: 55px;");
document.writeln("            background: #1492FF;");
document.writeln("            border-radius: 4px;");
document.writeln("            display: inline-block;");
document.writeln("            padding-top: 18px;");
document.writeln("            line-height: 0;");
document.writeln("cursor: pointer;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        #zoom .yybb .play_box_item_one,#zoom .yybb .play_box_item_two {");
document.writeln("            line-height: 0 !important;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .play_box_item_one:hover {");
document.writeln("            background: #3EA5FF;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .play_box_item_two {");
document.writeln("            width: 55px;");
document.writeln("            height: 55px;");
document.writeln("            background: #E63633;");
document.writeln("            border-radius: 4px;");
document.writeln("            display: inline-block;");
document.writeln("            padding-top: 14px;");
document.writeln("cursor: pointer;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .play_box_item_two:hover {");
document.writeln("            background: #EA5957;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .bf {");
document.writeln("            width: 17px !important;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .cx {");
document.writeln("            width: 27px !important;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .play_box_item p {");
document.writeln("            margin-top: 10px;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .xixi p.xixi_text {");
document.writeln("            font-size: 20px !important;");
document.writeln("            line-height: 32px !important;");
document.writeln("            text-indent: 0px !important;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .xixi_dj p.xixi_text_jd {");
document.writeln("            font-size: 20px !important;");
document.writeln("            line-height: 32px !important;");
document.writeln("            text-indent: 0px !important;");
document.writeln("        }");
document.writeln("        ");
document.writeln("        .yybb .play_box_item p {");
document.writeln("            font-size: 16px !important;");
document.writeln("            line-height: 32px !important;");
document.writeln("            text-indent: 0px !important;");
document.writeln("            text-align: center !important;");
document.writeln("        }");
document.writeln("        #zoom div.yybb .play_box .play_box_item p {");
document.writeln("            font-size: 16px !important;");
document.writeln("            line-height: 32px !important;");
document.writeln("            text-indent: 0px !important;");
document.writeln("            text-align: center !important;");
document.writeln("        }");
document.writeln("    </style>");
document.writeln("");
document.writeln("    <div class=\"xixi_dj\" style=\"display: none;\">");
document.writeln("");
document.writeln("        <div class=\"xixi_dj_box\">");
document.writeln("");
document.writeln("            <img class=\"xixi_img_dj\" src=\"//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3096/site/picture/1476/2105200950116559209.png\" alt=\"\">");
document.writeln("");
document.writeln("            <p class=\"xixi_text_jd\">收起</p>");
document.writeln("");
document.writeln("        </div>");
document.writeln("");
document.writeln("        <div class=\"play_box cf\">");
document.writeln("");
document.writeln("            <div class=\"play_box_item fl\">");
document.writeln("");
document.writeln("                <span class=\"play_box_item_one\">");
document.writeln("");
document.writeln("                    <img class=\"bf\" src=\"//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3096/site/picture/1476/2105200950115431251.png\" alt=\"\">");
document.writeln("");
document.writeln("                </span>");
document.writeln("");
document.writeln("                <p class=\"zt_text\">");
document.writeln("");
document.writeln("                    播放");
document.writeln("");
document.writeln("                </p>");
document.writeln("");
document.writeln("            </div>");
document.writeln("");
document.writeln("            <div class=\"play_box_item play_box_item2 fr\">");
document.writeln("");
document.writeln("                <span class=\"play_box_item_two\">");
document.writeln("");
document.writeln("                    <img class=\"cx\" src=\"//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3096/site/picture/1476/2105200950117232372.png\" alt=\"\">");
document.writeln("");
document.writeln("                </span>");
document.writeln("");
document.writeln("                <p class=\"cb_text\">");
document.writeln("");
document.writeln("                    重播");
document.writeln("");
document.writeln("                </p>");
document.writeln("");
document.writeln("            </div>");
document.writeln("");
document.writeln("        </div>");
document.writeln("");
document.writeln("    </div>");
document.writeln("");
document.writeln("    <div class=\'xixi\' style=\"display: block;\">");
document.writeln("");
document.writeln("        <img class=\"xixi_img\" src=\"//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3096/site/picture/1476/2105200950115821268.png\" alt=\"\">");
document.writeln("");
document.writeln("        <p class=\"xixi_text\">朗读</p>");
document.writeln("");
document.writeln("    </div>");
document.writeln("");
//移入移除

var onmover =

    [

        // defeult    

        "//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3096/site/picture/1476/2105200950115821268.png",

        // hover    

        "//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3096/site/picture/1476/2105200950116245318.png"

    ];

//点击 收起

var djArr =

    [

        "//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3096/site/picture/1476/2105200950116559209.png"

    ];

//暂停播放  

var ztbfArr =

    [

        // 播放

        "//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3096/site/picture/1476/2105200950116902768.png",

        // 暂停                

        "//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3096/site/picture/1476/2105200950115431251.png"

    ];

//重新开始  

var cxksArr =

    [

        // 重新开始

        "//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3096/site/picture/1476/2105200950117232372.png"

    ];

// 移入

function mouseOver() {

    var xixi_img = document.getElementsByClassName("xixi_img")[0];

    xixi_img.src = onmover[1];

}

// 移出

function mouseOut() {

    var xixi_img = document.getElementsByClassName("xixi_img")[0];

    xixi_img.src = onmover[0];

}

// 点击

function clickArr() {

    var xixi = document.getElementsByClassName("xixi")[0];

    var xixi_dj = document.getElementsByClassName("xixi_dj")[0];

    if (xixi_dj.style.display == "none") {

        xixi_dj.style.display = "block";

        xixi.style.display = "none";

    } else {

        xixi_dj.style.display = "none";

        xixi.style.display = "block";

    }

}

// 得到音频
function getMp3() {

    // var audios = $(".yybb audio")[0];
    // if($(".yybb audio").attr("src")){
    //     return audios;
    // } else {
    //     makeVoice();
    //     return audios;
    // }

    var audios = document.getElementsByTagName('audio');
    for (var i = 0; i < audios.length; i++) {
        if (audios[i].getAttribute('src') && audios[i].getAttribute('id') != "jp_audio_0") {
            return audios[i];
        } else if (!audios[i].getAttribute('src') && audios[i].getAttribute('id') != "jp_audio_0") {
            try {
                makeVoice();
                return audios[i];
            } catch (error) {
                console.log("报错了：" + error);
            }
        } else {}
    }

}

// 开始和停止
function Audioplayandpause() {

    /* //获取到你所定义的音频标签 */

    var audios = getMp3();

    // var audios = document.getElementsByTagName("audio")[0];

    /* //获取到img标签 */

    var bf = document.getElementsByClassName("bf")[0];

    var zt_text = document.getElementsByClassName("zt_text")[0];

    // var play_box_item_two = document.getElementsByClassName("play_box_item_two")[0];

    // var cb_text = document.getElementsByClassName("cb_text")[0];

    /* //判断音频是否停止 */

    if (audios.paused) {

        /* //如果已停止则播放音频并更换图标 */

        bf.src = ztbfArr[0];

        zt_text.innerText = "暂停";

        // console.log("播放2");

        audios.play();

    } else {

        /* //如果已停止重新加载音频并关闭音频和更换图标 */

        bf.src = ztbfArr[1];

        zt_text.innerText = "播放";

        audios.pause();

        // audios.load();

    }

}

function Audioload() {

    var audios = getMp3();

    audios.load();

    //    audios.pause();

    var bf = document.getElementsByClassName("bf")[0];

    var zt_text = document.getElementsByClassName("zt_text")[0];

    var play_box_item_two = document.getElementsByClassName("play_box_item_two")[0];

    var cb_text = document.getElementsByClassName("cb_text")[0];

    bf.src = ztbfArr[1];

    zt_text.innerText = "播放";

    play_box_item_two.style.background = "#D1D2D5";

    cb_text.style.color = "#AAAAAA";

    setTimeout(function () {

        audios.play();

        play_box_item_two.style.background = "#E63633";

        cb_text.style.color = "#666666";

        bf.src = ztbfArr[0];

        zt_text.innerText = "暂停";

    }, 3000)

}

function ymScroll() {

    var getCook = getCookie('cssstyle');

    if (getCook != null && getCook == 2) {

        window.onscroll = function () {

            //为了保证兼容性，这里取两个值，哪个有值取哪一个

            //scrollTop就是触发滚轮事件时滚轮的高度

            var scrollTop = document.documentElement.scrollTop || document.body.scrollTop;

            var xixi1 = document.getElementsByClassName('xixi')[0];

            var xixi_dj1 = document.getElementsByClassName('xixi_dj')[0];

            if (scrollTop > 800) {

                xixi1.style.top = "50%";

                xixi_dj1.style.top = "50%";

            } else {

                xixi1.style.top = "68%";

                xixi_dj1.style.top = "68%";

            }

            // console.log("滚动距离" + scrollTop);

        }

    }

}

function getCookie(name) {
    var strcookie = document.cookie;
    var arrcookie = strcookie.split("; ");
    for (var ji = 0; ji < arrcookie.length; ji++) {
        var arr = arrcookie[ji].split("=");
        if (arr[0] == name) {
            return arr[1]
        }
    }
    return ""
}

document.getElementsByClassName('xixi')[0].addEventListener('click', clickArr);

document.getElementsByClassName('xixi_dj_box')[0].addEventListener('click', clickArr);

document.getElementsByClassName('xixi')[0].addEventListener('mouseover', mouseOver);

document.getElementsByClassName('xixi')[0].addEventListener('mouseout', mouseOut);

document.getElementsByClassName('play_box_item_one')[0].addEventListener('click', Audioplayandpause);

document.getElementsByClassName('play_box_item_two')[0].addEventListener('click', Audioload);

ymScroll()