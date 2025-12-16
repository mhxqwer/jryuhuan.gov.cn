document.writeln("<script defer async type=\'text/javascript\' src=\'//wza.zj.gov.cn/dist/aria.js?appid=c847d7dedfba7f31713364ecb79b5a56");
document.writeln("\' charset=\'utf-8\'></script>");
document.writeln("<style>.ycdh a{display:block;width:60px;height:59px;}.wx_img{display:none;z-index: 999;}.wx:hover .wx_img{display:block;}</style>");
document.writeln("");
document.writeln("<div class=\"ycdh_div sj\" style=\"position: relative;\">");
document.writeln("	<a href=\"javascript:void(0);\" style=\"font-size: 17px;font-weight: bolder;color: #fff;text-align: center;line-height: 60px;cursor:pointer;\">");
document.writeln("		手机版");
document.writeln("	</a>");
document.writeln("	<div class=\"sj_img\" style=\"position: absolute;top: 64px;left: -230px;display:none;\"><img src=\"http://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3171/site/picture/0/1904181042078165668.png\" style=\"width: 219px;border: 1px solid #c1c1c1;\"></div>");
document.writeln("</div>");
document.writeln("<div class=\"ycdh_div\">");
document.writeln("	<a href=\"http://www.zjzwfw.gov.cn/jfaqfront_robot/index.html?webid=89\" style=\"font-size: 17px;font-weight: bolder;color: #fff;text-align: center;line-height: 30px;cursor:pointer;\">");
document.writeln("		智能<br/>问答");
document.writeln("	</a>");
document.writeln("	<div class=\"wx_img\" style=\"position: absolute;top: 64px;left: -230px;\"><img src=\"http://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3171/site/picture/old/W020171211568787737932.png\" style=\"width: 219px;border: 1px solid #c1c1c1;\"></div>");
document.writeln("</div>");
document.writeln("<div class=\"ycdh_div\">");
document.writeln("	<a href=\"https://weibo.com/yuhuanfabu\" title=\'微博\'>");
document.writeln("		<img src=\"http://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3171/site/picture/0/1901021658348319251.png\" alt=\"微博\">");
document.writeln("	</a>");
document.writeln("</div>");
document.writeln("<div class=\"ycdh_div\" style=\"display:none;\">");
document.writeln("	<a href=\"\">");
document.writeln("		<img src=\"http://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3171/site/picture/0/1901021658347329382.png\" alt=\"\">");
document.writeln("	</a>");
document.writeln("</div>");
document.writeln("<div class=\"ycdh_div\" style=\"display:none;\">");
document.writeln("	<a href=\"\">");
document.writeln("		<img src=\"http://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3171/site/picture/0/1901021658348963163.png\" alt=\"\">");
document.writeln("	</a>");
document.writeln("</div>");
document.writeln("<div class=\"ycdh_div wzabtn\">");
document.writeln("	<a href=\"javascript:void(0)\"  onclick=\'aria.start()\'>");
document.writeln("		<img src=\"http://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3171/site/picture/0/1901021658347648547.png\" alt=\"\">");
document.writeln("	</a>");
document.writeln("</div>");
document.writeln("<div class=\"ycdh_div\">");
document.writeln("  <a  name=\"StranLink\" id=\"StranLink\" style=\"font-size: 21px;font-weight: bolder;color: #fff;text-align: center;line-height: 60px;cursor:pointer;\">繁</a>");
document.writeln("");
document.writeln("</div>");
document.writeln("<div class=\"ycdh_div\" style=\"margin:0;\">");
document.writeln("	<a href=\"javascript:;\" onclick=\"totop();\">");
document.writeln("		<img src=\"http://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3171/site/picture/0/1901021658349292917.png\" alt=\"返回顶部\">");
document.writeln("	</a>");
document.writeln("</div>");
document.writeln("<script src=\"//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3171/site/script/0/1901241509565396.js\"></script>");


// window.onload=function (){
// 	var documentHeight = 0;
// 	var topPadding = 30;
// 	var sbj = $(".ycdh").offset().top;
// 	$(function() {
// 		// var Lhref = window.location.href;

// 		// if(Lhref.indexOf('gtb/index.jsp') >= 0) {
// 		// 	$('.jft').attr('href', 'http://www.yuhuan.gov.cn/');
// 		// 	$('.jft').html('简')

// 		// } else {
// 		// 	$('.jft').attr('href', 'http://www.yuhuan.gov.cn/gtb/index.jsp?url=http://www.yuhuan.gov.cn/');
// 		// 	$('.jft').html('繁')
// 		// }

// 		documentHeight = $(document).height();
// 		$(window).scroll(function() {
			
// 			var sideBarHeight = $(".ycdh").height();
// 			if($(window).scrollTop() > sbj) {
// 				var newPosition = ($(window).scrollTop() - sbj) + topPadding;
// 				var maxPosition = documentHeight - (sideBarHeight + 0);
// 				if(newPosition > maxPosition) {
// 					newPosition = maxPosition;
// 				}
// 				$(".ycdh").stop().animate({
// 					marginTop: newPosition
// 				});
// 			} else {
// 				$(".ycdh").stop().animate({
// 					marginTop: 0
// 				});
// 			};
// 		});
// 	});
// 	};

$('.sj').mouseover(function() {
    $('.sj_img').show();
})
$('.sj').mouseout(function() {
    $('.sj_img').hide();
})

function totop() {
    $("html,body").animate({
        scrollTop: 0
    });
};