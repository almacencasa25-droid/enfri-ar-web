// QR Model 2, version 5-L, byte mode, mask 0.
export function qrMatrix(value:string):boolean[][]{
 const bytes=Array.from(new TextEncoder().encode(value));if(bytes.length>106)throw new Error("QR demasiado largo");
 const bits:number[]=[];const add=(v:number,n:number)=>{for(let i=n-1;i>=0;i--)bits.push((v>>>i)&1)};
 add(4,4);add(bytes.length,8);for(const b of bytes)add(b,8);add(0,Math.min(4,864-bits.length));while(bits.length%8)bits.push(0);
 const data:number[]=[];for(let i=0;i<bits.length;i+=8)data.push(bits.slice(i,i+8).reduce((a,b)=>a*2+b,0));while(data.length<108)data.push(data.length%2===Math.ceil(bits.length/8)%2?236:17);
 const mul=(a:number,b:number)=>{let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&256)a^=285;}return r};
 let gen=[1],root=1;for(let i=0;i<26;i++){const g=Array(gen.length+1).fill(0);for(let j=0;j<gen.length;j++){g[j]^=gen[j];g[j+1]^=mul(gen[j],root);}gen=g;root=mul(root,2);}
 const rem=Array(26).fill(0);for(const b of data){const f=b^rem.shift();rem.push(0);for(let i=0;i<26;i++)rem[i]^=mul(gen[i+1],f);}
 const stream=[...data,...rem].flatMap(b=>Array.from({length:8},(_,i)=>(b>>>(7-i))&1));
 const n=37,m:(boolean|null)[][]=Array.from({length:n},()=>Array(n).fill(null));const set=(x:number,y:number,v:boolean)=>{if(x>=0&&y>=0&&x<n&&y<n)m[y][x]=v};
 for(const [x,y] of [[3,3],[n-4,3],[3,n-4]])for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));set(x+dx,y+dy,d!==2&&d!==4);}
 for(let i=8;i<n-8;i++){set(i,6,i%2===0);set(6,i,i%2===0);}
 for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(30+dx,30+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
 const format=0x77c4;const f=(i:number)=>!!((format>>>i)&1);
 for(let i=0;i<6;i++)set(8,i,f(i));set(8,7,f(6));set(8,8,f(7));set(7,8,f(8));for(let i=9;i<15;i++)set(14-i,8,f(i));
 for(let i=0;i<8;i++)set(n-1-i,8,f(i));for(let i=8;i<15;i++)set(8,n-15+i,f(i));set(8,n-8,true);
 let k=0,up=true;for(let x=n-1;x>=1;x-=2){if(x===6)x--;for(let j=0;j<n;j++){const y=up?n-1-j:j;for(let dx=0;dx<2;dx++){const xx=x-dx;if(m[y][xx]===null)m[y][xx]=!!((stream[k++]||0)^((xx+y)%2===0?1:0));}}up=!up;}
 return m.map(r=>r.map(Boolean));
}
export const verificationUrl=(id:string)=>"https://www.enfriar.com.ar/verificar?codigo="+id;
