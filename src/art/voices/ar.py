import re,json,unicodedata,numpy as np
import os
KJ=os.path.dirname(os.path.abspath(__file__))+'/../../data/'
H='\u064b\u064c\u064d\u064e\u064f\u0650\u0652\u0670';SH='\u0651'
def pre(t):
    t=unicodedata.normalize('NFC',t).replace('ﷺ',' صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ ').replace('ٱ','ا').replace('ـ','')
    t=t.replace('هٰذ','هَذ').replace('ذٰل','ذَل').replace('هٰؤ','هَؤ').replace('لٰك','لَك').replace('اللّٰه','الله').replace('اللَّه','الله').replace('لِلَّه','لِله').replace('لِلّٰه','لِله').replace('اللّه','الله').replace('\u0670','')
    t=re.sub('ـ|[«»"()]','',t);t=re.sub('([\u064b-\u0650\u0652])(\u0651)',r'\2\1',t);t=re.sub(' +([.،؟!؛:])',r'\1',t)
    return re.sub(r'\s+',' ',t).strip()
def paus(w):
    b=re.sub('[\u064b-\u0652]','',w)
    if b in('هو','هي','وهو','وهي') or len(b)<2:return w
    if re.search('(الله|لله)[\u064b-\u0650]$',w):return w[:-1]
    if re.search('ة[\u064b-\u0650]$',w):return w[:-1]
    if re.search('\u064b[اى]$',w):return re.sub('\u064b([اى])$','\u064e\\1',w)
    if re.search('ا\u064b$',w):return re.sub('ا\u064b$','\u064eا',w)
    if re.search('ء\u064b$',w):return re.sub('ء\u064b$','ء\u064eا',w)
    if re.search('ك[\u064e\u0650]$',w):return w
    if re.search('\u0652ت[\u064e\u064f\u0650]$',w) and not re.match('^[وفبلك]?[\u064e\u0650]?(ال|لل|لِل)',w):return w
    return re.sub('[\u064c\u064d\u064e\u064f\u0650]$','' if w[-2]==SH else '\u0652',w)
def spoken(t):
    t=pre(t)
    if t[-1] not in '.؟!؛':t+='.'
    return re.sub('([\u0621-\u0652]+)(?=[.،؟!؛])',lambda m:paus(m.group(1)),t)
C={'ب':'b','ت':'t','ث':'T','ج':'j','ح':'h','خ':'x','د':'d','ذ':'D','ر':'r','ز':'z','س':'s','ش':'S','ص':'s','ض':'d','ط':'t','ظ':'D','ع':"'",'غ':'g','ف':'f','ق':'q','ك':'k','ل':'l','م':'m','ن':'n','ه':'h','ء':"'",'أ':"'",'إ':"'",'ؤ':"'",'ئ':"'"}
VW={'\u064e':'a','\u064f':'u','\u0650':'i','\u064b':'an','\u064c':'un','\u064d':'in'};SUN='تثدذرزسشصضطظلن'
def ph(t):
    'ожидаемое звучание: согласные и гласные классами, долгота не различается'
    o=[];W=re.findall('[\u0621-\u0652]+',t);brk=True
    for m in re.finditer('([\u0621-\u0652]+)|([.،؟!؛:])',t):
        if m.group(2):brk=True;continue
        w=m.group(1);s='';i=0
        w=re.sub('^([وفبك]?[\u064e\u0650]?)ا(ل)\u0652?(?=['+SUN+']\u0651)',lambda k:k.group(1)+'\u0671',w);w=re.sub('^(لِ)ل\u0652?(?=['+SUN+']\u0651)',r'\1',w)
        if re.search('(الله|لله)',w):w=re.sub('الله','\u0671لَّاه',w).replace('لِله','لِلَّاه')
        # разбор букв
        while i<len(w):
            c=w[i];j=i+1;sh=0;v=''
            while j<len(w) and w[j] in H+SH:
                if w[j]==SH:sh=1
                else:v+=w[j]
                j+=1
            vv=''.join(VW.get(x,'') for x in v)
            if c=='\u0671' or c=='ا' and i==0 or c=='ا' and i<=2 and re.match('^[وفبلك][\u064e\u0650]?ا',w) and j<len(w) and w[j:j+2] in('ل\u0652','سْ','مْ'):
                if s=='' and (brk or not o or o[-1][-1:] not in 'aiu'):s+=(vv or 'a') if not(vv=='' and w[i+1:i+3] in('سْ','بْ','مْ')) else 'i'
            elif c=='آ':s+="'a"
            elif c in'اى':
                if c=='ا' and i==len(w)-1 and w[i-1]=='و':pass
                elif s[-1:]!='a':s+='a'
            elif c=='ة':s+='t'+vv if vv else ''
            elif c in'وي':
                k='w' if c=='و' else 'y';b='u' if c=='و' else 'i'
                if not vv and not sh and s[-1:]==b:pass
                elif not vv and not sh and '\u0652' not in v and s[-1:]!='a':s+=b
                else:s+=k*(1)+vv
            elif c in C:
                s+=C[c]+vv
            i=j
        s=re.sub(r'(.)\1+',r'\1',s)
        if s and o and o[-1][-1:]==s[:1]:s=s[1:]
        if s:o.append(s)
        brk=False
    return o
M={'b':['b'],'t':['t','t̪','tʰ','ʈ','tː','t̪ʰ'],'T':['θ','s','t̪','f'],'j':['dʒ','ʒ','ɡ','ɟ','dʑ'],'h':['h','ħ','ɦ','hh','x'],'x':['χ','x','q','h','ħ','ʁ'],'d':['d','d̪','ɖ','dˤ','t'],'D':['ð','d','z','d̪','ðˤ','v'],'r':['r','ɹ','ɾ','ʁ','rr','r̩'],'z':['z'],'s':['s','s̪','sː','ss','sˤ'],'S':['ʃ','ʂ','ɕ'],"'":['ʔ','ʕ','ɑ','q','ħ'],'g':['ɣ','ɡ','ʁ','q','x','χ'],'f':['f'],'q':['q','k','ɡ','χ'],'k':['k','kʰ','c','q'],'l':['l','ɫ','lʲ'],'m':['m'],'n':['n','ŋ','n̪','ɲ'],'w':['w','v','β','ʋ','u','uː'],'y':['j','i','iː','ʝ'],
 'a':['a','aː','ɐ','æ','ɑ','ɑː','ɛ','ɛː','ʌ','ə','a5','aa'],'i':['i','iː','ɪ','e','eː','i.','ɨ','ᵻ'],'u':['u','uː','ʊ','o','oː','ɔ','ɔː','o5']}
