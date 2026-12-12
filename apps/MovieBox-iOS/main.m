#if __has_include(<UIKit/UIKit.h>)
#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>
#import <SafariServices/SafariServices.h>
#else
#import "ABI.h"
#endif

@interface PlayerDelegate : UIResponder <UIApplicationDelegate, WKScriptMessageHandler>
@property(nonatomic,strong) UIWindow *window;
@end

static UIWindow *activeWindow;
@implementation PlayerDelegate
- (UIWindow *)window { return activeWindow; }
- (void)setWindow:(UIWindow *)window { activeWindow = window; }
- (void)userContentController:(WKUserContentController *)user didReceiveScriptMessage:(WKScriptMessage *)message {
    [self openSite];
}
- (void)openSite {
    NSURL *url = [NSURL URLWithString:@"https://moviebox.ph/id"];
    SFSafariViewController *browser = [[SFSafariViewController alloc] initWithURL:url];
    UIViewController *host = self.window.rootViewController;
    if (host.presentedViewController) host = host.presentedViewController;
    [host presentViewController:browser animated:YES completion:0];
}
- (BOOL)application:(UIApplication *)app didFinishLaunchingWithOptions:(NSDictionary *)options {
    CGRect screen = [[UIScreen mainScreen] bounds];
    self.window = [[UIWindow alloc] initWithFrame:screen];
    UIViewController *controller = [UIViewController new];
    controller.view = [[UIView alloc] initWithFrame:screen];
    controller.view.backgroundColor = [UIColor colorWithRed:0.04 green:0.06 blue:0.10 alpha:1];
    double x = (screen.size.width - 280) / 2;
    double y = screen.size.height / 2;
    UILabel *title = [[UILabel alloc] initWithFrame:(CGRect){{x,y-123},{280,54}}];
    title.textAlignment = 1;
    title.text = @"MovieBox Play";
    title.font = [UIFont boldSystemFontOfSize:32];
    title.textColor = [UIColor whiteColor];
    title.autoresizingMask = 45;
    [controller.view addSubview:title];
    for (int i=0; i<2; ++i) {
        UIButton *button = [UIButton buttonWithType:1];
        button.frame = (CGRect){{x,y-35+i*68},{280,52}};
        button.autoresizingMask = 45;
        button.backgroundColor = i ? [UIColor colorWithRed:0.11 green:0.16 blue:0.21 alpha:1] :
            [UIColor colorWithRed:0.34 green:0.9 blue:0.73 alpha:1];
        [button setTitle:i ? @"Pemutar & Koleksi" : @"Buka MovieBox Web" forState:0];
        [button setTitleColor:i ? [UIColor whiteColor] : [UIColor blackColor] forState:0];
        [button addTarget:self action:i ? @selector(openPlayer) : @selector(openSite) forControlEvents:64];
        [controller.view addSubview:button];
    }
    self.window.rootViewController = controller;
    self.window.overrideUserInterfaceStyle = 2;
    [self.window makeKeyAndVisible];
    return YES;
}
- (void)openPlayer {
    if (self.window.rootViewController.presentedViewController) return;
    CGRect screen = [[UIScreen mainScreen] bounds];
    UIViewController *controller = [UIViewController new];
    controller.modalPresentationStyle = 1;
    WKWebViewConfiguration *config = [WKWebViewConfiguration new];
    [config.userContentController addScriptMessageHandler:self name:@"moviebox"];
    config.allowsInlineMediaPlayback = YES;
    WKWebView *player = [[WKWebView alloc] initWithFrame:screen configuration:config];
    player.opaque = NO;
    player.backgroundColor = [UIColor blackColor];
    player.scrollView.contentInsetAdjustmentBehavior = 2;
    controller.view = player;
    [self.window.rootViewController presentViewController:controller animated:YES completion:0];
    NSURL *page = [[NSBundle mainBundle] URLForResource:@"index" withExtension:@"html"];
    [player loadFileURL:page allowingReadAccessToURL:page];
}
@end
int main(int argc, char **argv) {
    @autoreleasepool {
        return UIApplicationMain(argc, argv, (id)0, @"PlayerDelegate");
    }
}
