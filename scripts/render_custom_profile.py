import os,json,urllib.request,base64,math,html
from pathlib import Path
from datetime import date,timedelta
U="SailikNanda"
def fetch(url, data=None, token=None):
    headers={"User-Agent":"profile-renderer"}
    if token: headers["Authorization"]="Bearer "+token
    if data: headers["Content-Type"]="application/json"
    return urllib.request.urlopen(urllib.request.Request(url,data=json.dumps(data).encode() if data else None,headers=headers)).read()
token=os.environ.get("PROFILE_TOKEN") or os.environ["GITHUB_TOKEN"]
q="""query($login:String!){user(login:$login){name avatarUrl followers{totalCount} repositories(first:100,ownerAffiliations:OWNER,privacy:PUBLIC){totalCount nodes{stargazerCount primaryLanguage{name}}} contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}"""
r=json.loads(fetch("https://api.github.com/graphql",{"query":q,"variables":{"login":U}},token))
u=r["data"]["user"]; cal=u["contributionsCollection"]["contributionCalendar"]; weeks=cal["weeks"]; days=[d for w in weeks for d in w["contributionDays"]]; total=cal["totalContributions"]
stars=sum(x["stargazerCount"] for x in u["repositories"]["nodes"]); followers=u["followers"]["totalCount"]
run=best=0
for d in days:
    run=run+1 if d["contributionCount"] else 0
    best=max(best,run)
current=0
for d in reversed(days[:-1] if days[-1]["contributionCount"]==0 else days):
    if not d["contributionCount"]: break
    current+=1
out=Path("assets/custom-profile");out.mkdir(parents=True,exist_ok=True)
def txt(x,y,s,size=16,color="#e6faff",extra=""):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}" {extra}>{html.escape(str(s))}</text>'
def rect(x,y,w,h,c,rx=0,extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{c}" {extra}/>'
def save(name,h,body,bg="#0b101a"):
    (out/(name+".svg")).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="900" height="{h}" viewBox="0 0 900 {h}" font-family="Arial,sans-serif"><defs><linearGradient id="holo" x2="1" y2="1"><stop stop-color="#8547ff"/><stop offset=".35" stop-color="#26d9f0"/><stop offset=".65" stop-color="#44e9a7"/><stop offset="1" stop-color="#f18bc4"/></linearGradient><linearGradient id="blue" x2="1" y2="1"><stop stop-color="#134d60"/><stop offset=".4" stop-color="#101727"/><stop offset="1" stop-color="#241b39"/></linearGradient><linearGradient id="gold" x2="1" y2="1"><stop stop-color="#33270e"/><stop offset="1" stop-color="#080807"/></linearGradient><clipPath id="photo"><rect x="64" y="82" width="306" height="174" rx="8"/></clipPath></defs>'+rect(0,0,900,h,bg,24)+body+'</svg>')
avatar=base64.b64encode(fetch(u["avatarUrl"])).decode()
b=rect(40,25,350,350,"url(#holo)",23)+rect(48,33,334,334,"#101b25",17)+txt(64,66,u["name"],23)+txt(325,66,"★ "+str(stars),15,"#f5d86b")+f'<image x="64" y="82" width="306" height="174" preserveAspectRatio="xMidYMid slice" clip-path="url(#photo)" xlink:href="data:image/jpeg;base64,{avatar}"/>'+txt(64,278,"COMMON · "+str(u["repositories"]["totalCount"])+" REPOS",12,"#a9bddb")
for i,(lang,c) in enumerate([("JavaScript","#f7df1e"),("Python","#559bd0"),("CSS","#bb9cde")]):
    b+=rect(65,293+i*20,12,12,c,3)+txt(85,304+i*20,lang,13)
b+=txt(430,72,"C O L L E C T O R ’ S   E D I T I O N",12,"#91c5df")+txt(430,119,"@sailiknanda",37)+txt(430,148,"JavaScript · Python developer",16,"#a9b5c7")
for i,(label,val) in enumerate([("STARS",stars),("FOLLOWERS",followers),("CONTRIBUTIONS",f"{total:,}"),("DAY STREAK",current)]):
    x=430+(i%2)*205;y=185+(i//2)*87
    b+=rect(x,y,190,76,"#151523",12,'stroke="#282c40"')+txt(x+17,y+32,val,26,"#59d8d4")+txt(x+17,y+57,label,11,"#a6b1c8")
save("collector",400,b,"#09090e")
def grid(ws,x,y,step,colors):
    b=""
    for i,w in enumerate(ws):
        for d in w["contributionDays"]:
            n=d["contributionCount"]; j=(date.fromisoformat(d["date"]).weekday()+1)%7
            level=0 if n==0 else min(4,1+int(math.log2(n)))
            b+=rect(x+i*step,y+j*step,step-3,step-3,colors[level],2)
    return b
b=rect(0,0,900,240,"url(#blue)",24)+rect(28,25,844,190,"#0c1420",20,'stroke="#2383a4"')+txt(47,62,"Contribution Activity",27,"#24c9fa")+txt(49,90,f"{total:,} contributions in the last year",15,"#8edfff")+grid(weeks,48,112,15,["#102131","#17465d","#186c8c","#2496bd","#23c7f4"])
save("activity",240,b)
b=rect(0,0,900,265,"url(#gold)",24)+txt(35,44,"B E H I N D   T H E   S C E N E S  ·  26 WEEKS",13,"#d3b875")+grid(weeks[-26:],35,77,18,["#211d12","#45361a","#79591e","#b48732","#ffda73"])
for i,(label,val) in enumerate([("DAYS ON SET",str(current)+" days"),("LONGEST SHOOT",str(best)+" days"),("SCENES THIS YEAR",f"{total:,}")]):
    b+=txt(590,83+i*57,label,12,"#d3b875")+txt(590,106+i*57,val,22,"#fff1c8")
save("behind",265,b)
b=rect(0,0,900,440,"#104749",24)+txt(35,48,"C O N T R I B U T I O N  C I T Y",13,"#8ee5d9")+txt(35,83,f"{total:,}",32)+txt(35,106,"contributions in the last year",14,"#b1e8df")+txt(35,136,str(sum(d["contributionCount"]>0 for d in days))+" active days",14)+txt(35,157,"Busiest day: "+str(max(d["contributionCount"] for d in days)),14)
for i,w in enumerate(weeks):
    for d in w["contributionDays"]:
        j=(date.fromisoformat(d["date"]).weekday()+1)%7;n=d["contributionCount"];x=330+i*9-j*9;y=105+i*4.1+j*4.1;h=min(115,math.sqrt(n)*9)
        def poly(points,c):
            return '<polygon points="'+' '.join(f'{a:.1f},{v:.1f}' for a,v in points)+'" fill="'+c+'" stroke="#1c6969" stroke-width=".4"/>'
        b+=poly([(x,y),(x+9,y+4),(x,y+8),(x-9,y+4)],"#246b6c")
        if n:
            b+=poly([(x-9,y+4),(x,y+8),(x,y+8-h),(x-9,y+4-h)],"#389b94")+poly([(x,y+8),(x+9,y+4),(x+9,y+4-h),(x,y+8-h)],"#247b7b")+poly([(x,y-h),(x+9,y+4-h),(x,y+8-h),(x-9,y+4-h)],"#91e4d2")
save("city",440,b)
