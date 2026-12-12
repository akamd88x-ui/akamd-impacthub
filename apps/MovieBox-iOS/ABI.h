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
__attribute__((objc_root_class)) @interface NSObject { Class isa; }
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
@interface UIView (Layout)
@property CGRect frame;
@property unsigned long autoresizingMask;
- (void)addSubview:(UIView *)view;
@end
@interface UIColor (Palette)
+ (instancetype)whiteColor;
+ (instancetype)colorWithRed:(double)red green:(double)green blue:(double)blue alpha:(double)alpha;
@end
@interface UIFont:NSObject
+ (instancetype)boldSystemFontOfSize:(double)size;
@end
@interface UILabel:UIView
@property(copy) NSString *text;
@property(strong) UIFont *font;
@property(strong) UIColor *textColor;
@property long textAlignment;
@end
@interface UIButton:UIView
+ (instancetype)buttonWithType:(long)type;
- (void)setTitle:(NSString *)title forState:(unsigned long)state;
- (void)setTitleColor:(UIColor *)color forState:(unsigned long)state;
- (void)addTarget:(id)target action:(SEL)action forControlEvents:(unsigned long)events;
@end
@interface UIViewController (Presentation)
@property long modalPresentationStyle;
- (UIViewController *)presentedViewController;
@end
