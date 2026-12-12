// Minimal declarations for the cross-build. On macOS use the Apple headers.
typedef _Bool BOOL;
#define YES 1
#define NO 0
typedef struct CGPoint { double x,y; } CGPoint;
typedef struct CGSize { double width,height; } CGSize;
typedef struct CGRect { CGPoint origin; CGSize size; } CGRect;
@class NSDictionary, UIApplication, NSString, NSURL;
@protocol UIApplicationDelegate
@end
__attribute__((objc_root_class)) @interface NSObject
+ (instancetype)alloc;
+ (instancetype)new;
@end
@interface UIResponder:NSObject @end
@interface UIColor:NSObject
+ (instancetype)blackColor;
@end
@interface UIView:UIResponder
- (instancetype)initWithFrame:(CGRect)rect;
@property BOOL opaque;
@property(strong) UIColor *backgroundColor;
@property long overrideUserInterfaceStyle;
@end
@interface UIViewController:UIResponder
@property(strong) UIView *view;
@end
@interface UIWindow:UIView
@property(strong) UIViewController *rootViewController;
- (void)makeKeyAndVisible;
@end
@interface UIScreen:NSObject
+ (instancetype)mainScreen;
- (CGRect)bounds;
@end
@interface UIScrollView:UIView
@property long contentInsetAdjustmentBehavior;
@end
@interface WKWebViewConfiguration:NSObject
@property BOOL allowsInlineMediaPlayback;
@end
@interface WKWebView:UIView
- (instancetype)initWithFrame:(CGRect)rect configuration:(WKWebViewConfiguration *)config;
- (id)loadFileURL:(NSURL *)url allowingReadAccessToURL:(NSURL *)access;
- (UIScrollView *)scrollView;
@end
@interface NSBundle:NSObject
+ (instancetype)mainBundle;
- (NSURL *)URLForResource:(NSString *)resource withExtension:(NSString *)ext;
@end
extern int UIApplicationMain(int,char **,NSString *,NSString *);
@interface NSURL:NSObject
+ (instancetype)URLWithString:(NSString *)url;
@end
@protocol WKScriptMessageHandler
@end
@class WKScriptMessage;
@interface WKUserContentController:NSObject
- (void)addScriptMessageHandler:(id)handler name:(NSString *)name;
@end
@interface WKWebViewConfiguration (Bridge)
- (WKUserContentController *)userContentController;
@end
@interface SFSafariViewController:UIViewController
- (instancetype)initWithURL:(NSURL *)url;
@end
@interface UIViewController (Modal)
- (void)presentViewController:(UIViewController *)vc animated:(BOOL)animated completion:(id)block;
@end
