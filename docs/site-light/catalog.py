from pathlib import Path
import subprocess as sp,json,re
films={}
for d in sorted(Path('../../videos/narrated').glob('v0*')):
 n=int(d.name[1:4])
 mp=next((d/'renders').glob('*1.2x.mp4' if n==1 else 'Sail*.mp4'))
 srt=next((d/'renders').glob('*1.2x.srt' if n==1 else '*.srt')).read_text()
 cues=re.findall(r'00:(\d\d):(\d\d),(\d+) --> .*?\n([^\n]+)',srt)
 title,first,last,tags={
 1:('夜间询盘','凌晨两点的询盘','早上怎么接手？','买家 分身 多少 简报'),
 2:('经营问数','八万美元逾期款','先给谁打电话？','货款 图表 订单 水单'),
 3:('发信检查','报价邮件发送前','再查四个细节','邮件 称呼 附件 工厂'),
 4:('划词速算','三百箱货','一个柜装得下吗？','迪拜 汇率 外箱 通话'),
 5:('画册更新','画册改了价格','链接还能用吗？','画册 分享 替换 下载'),
 6:('单证核验','最迟装船日','为什么差了两天？','金额 单证 毛重 最迟'),
 7:('AI 智能报价','三份询价资料','整理成一张报价单','数量 助手 目的港 单价'),
 12:('统一收件箱','四个平台的消息','一个窗口接手','平台 翻译 采购商 昨天'),
 18:('销售教练','别家便宜一成','这单怎么谈？','客户 材质 数量 陪练'),
 20:('打印模板','换了系统','还能用旧报价单吗？','公司 模板 字段 导出')
 }[n]
 sections=[[0,'开场']]
 for key in tags.split()[1:]:
  for m,s,ms,t in cues:
   time=int(m)*60+int(s)
   if key in t and time>=sections[-1][0]+6:
    sections.append([time,key]);break
 duration=round(float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',mp])))
 poster='posters/'+str(n)+'.jpg'
 if not Path(poster).exists():sp.run(['ffmpeg','-v','error','-ss',str(round(duration*.54)),'-i',mp,'-vf','scale=1056:-2','-frames:v','1','-q:v','2','-y',poster],check=True)
 films[n]=dict(code=f'V{n:03}',title=title,first=first,last=last,src=str(mp),poster=poster,steps=sections,duration=duration)
 print(n,sections)
Path('films.json').write_text(json.dumps(films,ensure_ascii=False))
