# usage: python3 join.py out.png a.png b.png ...   (puts pictures side by side)
import sys
from PIL import Image
a=[Image.open(f).convert('RGB') for f in sys.argv[2:]]
o=Image.new('RGB',(sum(i.width for i in a),max(i.height for i in a)),'white');x=0
for i in a:o.paste(i,(x,0));x+=i.width
o.save(sys.argv[1])
