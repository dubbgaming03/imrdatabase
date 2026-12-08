#include <stdio.h>
#include <stdlib.h>
#include <string.h>
/* usage: lz4 in out rawsize ; decodes one LZ4 block */
int main(int c,char**v){FILE*f=fopen(v[1],"rb");fseek(f,0,2);long n=ftell(f);rewind(f);unsigned char*s=malloc(n);fread(s,1,n,f);fclose(f);
long m=atol(v[3]);unsigned char*d=malloc(m+64);long i=0,o=0;
while(i<n){int t=s[i++];long l=t>>4;if(l==15){int b;do{b=s[i++];l+=b;}while(b==255);}memcpy(d+o,s+i,l);i+=l;o+=l;if(i>=n)break;
int off=s[i]|(s[i+1]<<8);i+=2;long ml=t&15;if(ml==15){int b;do{b=s[i++];ml+=b;}while(b==255);}ml+=4;long p=o-off;while(ml--)d[o++]=d[p++];}
f=fopen(v[2],"wb");fwrite(d,1,o,f);fclose(f);return o!=m;}
