const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('aosApp', {
  appName: 'AOS PVC PRINT',
  version: '1.0.0'
});
