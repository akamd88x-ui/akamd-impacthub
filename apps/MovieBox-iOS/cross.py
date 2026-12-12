import subprocess, pathlib,sys
p=pathlib.Path('build')
p.mkdir(exist_ok=True)
frameworks={'SafariServices':'_OBJC_CLASS_$_SFSafariViewController','UIKit':'_UIApplicationMain _OBJC_CLASS_$_UIWindow _OBJC_CLASS_$_UIViewController _OBJC_CLASS_$_UIScreen _OBJC_CLASS_$_UIColor _OBJC_CLASS_$_UIResponder _OBJC_METACLASS_$_UIResponder','WebKit':'_OBJC_CLASS_$_WKWebViewConfiguration _OBJC_CLASS_$_WKWebView','Foundation':'_OBJC_CLASS_$_NSBundle _OBJC_CLASS_$_NSURL','CoreFoundation':'___CFConstantStringClassReference','libobjc':'_OBJC_METACLASS_$_NSObject _objc_unsafeClaimAutoreleasedReturnValue _objc_msgSend _objc_release _objc_retain _objc_storeStrong _objc_retainAutoreleasedReturnValue _objc_autoreleasePoolPush _objc_autoreleasePoolPop _objc_alloc _objc_alloc_init __objc_empty_cache _objc_retainAutoreleaseReturnValue _objc_autoreleaseReturnValue','libSystem':'dyld_stub_binder ___stack_chk_guard ___stack_chk_fail _memcpy _memset'}
args=[]
for k,v in frameworks.items():
    path={'libobjc':'/usr/lib/libobjc.A.dylib','libSystem':'/usr/lib/libSystem.B.dylib'}.get(k,f'/System/Library/Frameworks/{k}.framework/{k}')
    (p/f'{k}.tbd').write_text(f"""--- !tapi-tbd
tbd-version: 4
targets: [ arm64-ios ]
install-name: '{path}'
exports:
  - targets: [ arm64-ios ]
    symbols: [ {', '.join(v.split())} ]
...
""")
    if k!='libSystem':args.append(str(p/f'{k}.tbd'))
subprocess.run([sys.executable,'-m','ziglang','cc','-target','aarch64-ios.15.0','-Os','-g0','-fobjc-arc','-Lbuild','main.m',*args,'-o','build/MovieBox'],check=True)
