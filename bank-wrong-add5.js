// 行测错题本·判断推理（定义判断）追加：第 10 批板书错题
(function(){
  var NEW = [{"q":"〔判断·定义〕第三章 定义判断·沉锚效应：人们作出判断时易受第一印象或第一信息支配，像沉入海底的锚一样把思想固定在某处。下列选项「没有」应用到沉锚效应的是（　）","opt":{"A":"一家粥店服务员为客人盛粥后总问「加一个鸡蛋还是两个？」，另一家服务员总问「加不加鸡蛋？」，头一家日销售额总高于后一家","B":"男孩邀请心仪女生说「出去玩好吗？」，女孩觉得拒绝好像很自然、答应显得太主动，就说「下次吧」，男孩认为女孩无意与他交往","C":"邻居偷走华盛顿的马被发现拒不承认，华盛顿捂住马的双眼问「马哪只眼是瞎的？」，邻居说「右眼」，事实上马的两只眼睛都没毛病","D":"去商场闲逛，导购诱导说「反正今天是出来买鞋的，甲或者乙都很适合你的气质，请选一双吧」，然后你就挑选了其中一双"},"ans":"B","desc":"用「同构排除法」最快：比较四个选项的内容/结构/色彩是否一致。A、C、D 结构完全同构——都是先抛出一个带预设的「二选一」问句（加一个还是两个／哪只眼瞎／甲还是乙），把对方的思路直接锚定在这两个预设里，属于典型的沉锚效应。B 只有一次表态（「下次吧」），没有给出任何二选一的预设选项，男孩的判断来自她明确的答复，不存在被第一信息框定到某个选项的情况，因此不属于沉锚效应，选 B。"}];

  function big(tag) { return (tag || '').split('·')[0]; }

  function apply() {
    var banks = window.BANKS || [];
    var b = null;
    for (var i = 0; i < banks.length; i++) { if (banks[i].id === 'misxingce') { b = banks[i]; break; } }
    if (!b || !b.items) return 0;
    var added = 0;
    for (var j = 0; j < NEW.length; j++) {
      var it = NEW[j];
      var exists = false;
      for (var k = 0; k < b.items.length; k++) { if (b.items[k].q === it.q) { exists = true; break; } }
      if (exists) continue;
      var tag = (it.q.match(/〔([^·〕]+·[^〕]+)〕/) || [])[1] || '';
      var grp = big(tag);
      var last = -1;
      for (var m = 0; m < b.items.length; m++) {
        var t = (b.items[m].q.match(/〔([^·〕]+·[^〕]+)〕/) || [])[1] || '';
        if (big(t) === grp) last = m;
      }
      if (last >= 0) b.items.splice(last + 1, 0, it); else b.items.push(it);
      added++;
    }
    return added;
  }

  var n = apply();
  if (n > 0 && window.renderExtraBanks) { try { window.renderExtraBanks(); } catch (e) { } }
})();
