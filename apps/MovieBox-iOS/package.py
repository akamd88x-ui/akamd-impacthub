from pathlib import Path
import plistlib,zipfile,subprocess,sys,platform
from PIL import Image,ImageDraw
out=Path('build')
out.mkdir(exist_ok=True)
if platform.system()=='Darwin':
    subprocess.run('xcrun --sdk iphoneos clang -arch arm64 -miphoneos-version-min=15.0 -Os -fobjc-arc main.m -framework UIKit -framework Foundation -framework WebKit -framework SafariServices -o build/MovieBox'.split(),check=True)
else:
    subprocess.run([sys.executable,'cross.py'],check=True)
info=dict(CFBundleName='MovieBox',CFBundleDisplayName='MovieBox Play',CFBundleIdentifier='io.github.akamd88x.movieboxplay',CFBundleExecutable='MovieBox',CFBundlePackageType='APPL',CFBundleInfoDictionaryVersion='6.0',CFBundleDevelopmentRegion='id',CFBundleVersion='3',CFBundleShortVersionString='1.0.2',MinimumOSVersion='15.0',LSRequiresIPhoneOS=True,UIDeviceFamily=[1],CFBundleSupportedPlatforms=['iPhoneOS'],UIRequiredDeviceCapabilities=['arm64'],UILaunchScreen={},UIUserInterfaceStyle='Dark',UISupportedInterfaceOrientations=['UIInterfaceOrientationPortrait','UIInterfaceOrientationLandscapeLeft','UIInterfaceOrientationLandscapeRight'],CFBundleIcons=dict(CFBundlePrimaryIcon=dict(CFBundleIconFiles=['Icon60'])),NSPhotoLibraryUsageDescription='Memilih video untuk diputar di perangkat Anda.')
im=Image.new('RGB',(600,600),'#101823')
d=ImageDraw.Draw(im)
d.rounded_rectangle((90,119,510,481),radius=89,fill='#56e5ba')
d.polygon([(250,198),(250,402),(411,300)],fill='#101823')
with zipfile.ZipFile('MovieBox-Play-unsigned.ipa','w',zipfile.ZIP_DEFLATED) as z:
    prefix='Payload/MovieBox.app/'
    z.writestr(prefix+'Info.plist',plistlib.dumps(info))
    for scale in (2,3):
        path=out/f'Icon60@{scale}x.png'
        im.resize((60*scale,)*2,Image.Resampling.LANCZOS).save(path)
        z.write(path,prefix+path.name)
    z.write('index.html',prefix+'index.html')
    binary=out/'MovieBox'
    binary.chmod(0o755)
    z.write(binary,prefix+'MovieBox')
