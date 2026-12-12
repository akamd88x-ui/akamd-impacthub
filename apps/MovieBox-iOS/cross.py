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
subprocess.run([sys.executable,'-m','ziglang','cc','-target','aarch64-ios.15.0','-Os','-g0','-fobjc-arc','-Wl,-headerpad,0x1000','-Lbuild','main.m',*args,'-o','build/MovieBox'],check=True)

# Reserve room for the signing tool to insert LC_CODE_SIGNATURE without
# moving ARM64 instructions. Validate the linker layout before packaging.
import struct
exe = p / 'MovieBox'
data = bytearray(exe.read_bytes())
count, size = struct.unpack_from('<II',data,16)
pos = 32
first_section = len(data)
for _ in range(count):
    cmd, length = struct.unpack_from('<II',data,pos)
    if cmd == 0x19:
        name = bytes(data[pos+8:pos+24]).rstrip(b'\0')
        if name == b'__TEXT':
            first_section = struct.unpack_from('<I',data,pos+72+48)[0]
    pos += length
if pos != size+32 or first_section-pos < 4096 or any(data[pos:first_section]):
    raise ValueError('Missing empty Mach-O header space')
print('Free bytes after Mach-O commands:',first_section-pos)
