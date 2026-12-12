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

@implementation PlayerDelegate
- (void)userContentController:(WKUserContentController *)user didReceiveScriptMessage:(WKScriptMessage *)message {
    NSURL *url = [NSURL URLWithString:@"https://moviebox.ph/id"];
    SFSafariViewController *browser = [[SFSafariViewController alloc] initWithURL:url];
    [self.window.rootViewController presentViewController:browser animated:YES completion:0];
}
- (BOOL)application:(UIApplication *)app didFinishLaunchingWithOptions:(NSDictionary *)options {
    CGRect screen = [[UIScreen mainScreen] bounds];
    self.window = [[UIWindow alloc] initWithFrame:screen];
    UIViewController *controller = [UIViewController new];
    WKWebViewConfiguration *config = [WKWebViewConfiguration new];
    [config.userContentController addScriptMessageHandler:self name:@"moviebox"];
    config.allowsInlineMediaPlayback = YES;
    WKWebView *player = [[WKWebView alloc] initWithFrame:screen configuration:config];
    player.opaque = NO;
    player.backgroundColor = [UIColor blackColor];
    player.scrollView.contentInsetAdjustmentBehavior = 2;
    controller.view = player;
    self.window.rootViewController = controller;
    self.window.overrideUserInterfaceStyle = 2;
    [self.window makeKeyAndVisible];
    NSURL *page = [[NSBundle mainBundle] URLForResource:@"index" withExtension:@"html"];
    [player loadFileURL:page allowingReadAccessToURL:page];
    return YES;
}
@end
int main(int argc, char **argv) {
    @autoreleasepool {
        return UIApplicationMain(argc, argv, (id)0, @"PlayerDelegate");
    }
}
