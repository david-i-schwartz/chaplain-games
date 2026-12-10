import re,subprocess,sys
d='/home/user/work/fc/'
subprocess.run(['node','/home/user/src/web-mobile-apps/tools/cli.js','new',d+'spec.json',d+'gen.html'],check=True)
h=open(d+'gen.html').read()
def put(h,a,b,body):
    i=h.index(a);j=h.index(b,i)
    return h[:i+len(a)]+'\n'+body.rstrip('\n')+'\n'+h[j:]
h=put(h,'/* ==== APP CSS START ==== */','/* ==== APP CSS END ==== */',open(d+'app.css').read())
h=put(h,'<!-- ==== APP PANELS START ==== -->','<!-- ==== APP PANELS END ==== -->',open(d+'panels.html').read())
code=open(d+'app.js').read().replace('</script','<\\/script')
h=put(h,'/* ==== APP CODE START ==== */','/* ==== APP CODE END ==== */',code)
out=sys.argv[1] if len(sys.argv)>1 else d+'four-chaplains-0.1.html'
open(out,'w').write(h);print('wrote',out,len(h))
