// QA only. Reject external TCP connections in the Node process. Browser is a separate process.
const net=require('node:net'),original=net.Socket.prototype.connect;
net.Socket.prototype.connect=function(...args){
 const a=Array.isArray(args[0])?args[0]:args;
 const host=typeof a[0]==='object'?a[0].host:typeof a[1]==='string'?a[1]:null;
 if(host&&!['localhost','0.0.0.0','::','127.0.0.1','::1','::ffff:127.0.0.1'].includes(host))throw Error('External TCP denied: '+host);
 return original.apply(this,args);
};
