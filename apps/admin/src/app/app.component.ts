import { Component,  ElementRef, Input } from '@angular/core';

interface MaintenanceScenario {
  id: string;
  title: string;
  hostVersion: string;
  remoteVersion: string;
  shareScopeConfig: string;
  outcome: 'shared-singleton' | 'isolated-scope' | 'fallback-safe';
  outcomeLabel: string;
  explanation: string;
}

@Component({
  selector: 'test-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: false,
})
export class AppComponent {
  title = 'admin';

  selectedScenarioId = 'minor-patch';

  scenarios: MaintenanceScenario[] = [
    {
      id: 'minor-patch',
      title: 'Scenario 1: Independent Patch Release (Zero Host Rebuild)',
      hostVersion: '@angular/core 22.1.0',
      remoteVersion: '@angular/core 22.1.4',
      shareScopeConfig: "shareScope: autoShareScope({ level: 'minor' }) // -> 'ng22.1'",
      outcome: 'shared-singleton',
      outcomeLabel: 'SHARED SINGLETON (Downloaded Once)',
      explanation:
        'Because both Host and Remote resolve to shareScope "ng22.1", Native Federation negotiates the highest compatible SemVer (22.1.4) in the browser Import Map. The remote team deploys a patch without rebuilding the Shell!',
    },
    {
      id: 'major-upgrade',
      title: 'Scenario 2: Gradual Angular Minor/Major Migration',
      hostVersion: '@angular/core 22.1.0 (Scope: ng22.1)',
      remoteVersion: '@angular/core 22.2.0 (Scope: ng22.2)',
      shareScopeConfig: "shareScope: autoShareScope({ level: 'minor' })",
      outcome: 'isolated-scope',
      outcomeLabel: 'ISOLATED SHARE SCOPES (No Collision)',
      explanation:
        'When a team upgrades their remote to Angular 22.2 ahead of the rest of the organization, autoShareScope() places its externals in bucket "ng22.2" so it never corrupts singletons in "ng22.1".',
    },
    {
      id: 'remote-offline',
      title: 'Scenario 3: Remote Deployment Window / Service Outage',
      hostVersion: 'Shell Online (:4200)',
      remoteVersion: 'Remote Deploying (:4202 unreachable)',
      shareScopeConfig: "loadRemoteModule({ remoteName: 'admin', exposedModule: './Module', fallback })",
      outcome: 'fallback-safe',
      outcomeLabel: 'GRACEFUL FALLBACK MODULE',
      explanation:
        'Native Federation v22 supports a typed fallback directly in loadRemoteModule(). If a remote is mid-deployment or unreachable, the Shell catches it and renders a fallback module instead of breaking navigation.',
    },
  ];

  comparisonRows = [
    {
      aspect: 'Underlying Mechanism',
      webpackMf: 'Custom Webpack runtime (__webpack_require__.f.remotes)',
      nativeFed: 'W3C Web Standards: ESM + Browser Import Maps (es-module-shims)',
      advantage: 'Future-proof; zero lock-in to Webpack internals',
    },
    {
      aspect: 'Angular CLI Integration',
      webpackMf: 'Custom webpack config wrapper (ngx-build-plus) diverging from CLI',
      nativeFed: 'Delegates directly to official @angular/build:application (esbuild)',
      advantage: 'Instant support for Angular 22+, SSR, Hydration, I18N & fast builds',
    },
    {
      aspect: 'Dependency Caching & Speed',
      webpackMf: 'Re-bundles shared libraries on every webpack compilation',
      nativeFed: 'Caches built ESM externals in node_modules/.cache/native-federation',
      advantage: 'Sub-second incremental rebuilds during daily maintenance',
    },
    {
      aspect: 'Version Upgrade Safety',
      webpackMf: 'Manual shared config strings; easy to cause singleton crashes',
      nativeFed: 'autoShareScope(), fromPackageJson(), denseChunking & denseExternals',
      advantage: 'Automated SemVer scoping from package.json with compact remoteEntry.json',
    },
    {
      aspect: 'Local Dev DX across Repos',
      webpackMf: 'Requires manual server restarts when npm-linked shared libs change',
      nativeFed: 'Polls symlinked npm-link packages + SSE ({ sse: true }) auto-reload',
      advantage: 'Edit a shared library and watch the Host browser reload automatically',
    },
  ];

  get activeScenario(): MaintenanceScenario {
    return (
      this.scenarios.find((s) => s.id === this.selectedScenarioId) ||
      this.scenarios[0]
    );
  }

  selectScenario(id: string): void {
    this.selectedScenarioId = id;
  }
   dadds: ElementRef = {} as ElementRef;
  // dadds1 =  document.querySelector('#progress-circle');
  // @Input() progress: number = 0;

  constructor(private host: ElementRef<HTMLElement>) { }
    
  // ngOnChanges(changes: any) {
  //   const value = changes.progress.currentValue;

  //   const property = 'stroke-dashoffset' // or 'background' depending on the approach you choose
  //   const progressValue = this.computeProgressValue(value);

  //   this.host.nativeElement.style.setProperty(`--progress-${property}`, progressValue);
  // }
    
  computeProgressValue(val: number) {
    // if conic-gradient approach
    const angle = 360 * val;
    return `radial-gradient(white 50%, transparent 51%),
    conic-gradient(transparent 0deg ${angle}deg, gainsboro ${angle}deg 360deg),
    conic-gradient(#40C081 0deg, #40C081 90deg, #40C081 180deg, #40C081)`;
    
    // if SVG approach
    // return 100 - (100 * val);
  }

  csacsd(val: any){
    const property = 'background' // or 'background' depending on the approach you choose
    const progressValue = this.computeProgressValue(val);
setTimeout(() => {
  const gv= document.querySelector('#progress-circle') as HTMLElement | null;
  if (gv!= null) {
    gv.style.setProperty(`--progress-${property}`, progressValue);
    const root = document.documentElement
    console.log(`--progress-${property}`, progressValue, root, document.querySelector('#progress-circle'));
  }
 
}, 1000);
   
    
  }

  // nhvj(){
  //   this.computeProgressValue(.3);
  // }

  ngOnInit(){
    // this.asdcsd();
    // this.csacsd(1);
    // this.timer()s

    // this.fzfcsd();
  // this.timer()

  // this.dfgdrbzd(100)s
  
  }

  dfgdrbzd(val){
    var progress = document.querySelector('.progress') as HTMLElement,
    totalLength = (progress.offsetWidth * 2) + (progress.offsetHeight * 2);
console.log(progress.offsetWidth,progress.offsetHeight, totalLength );

  // var btn = document.querySelector('#enter'),
  //   progressVal = document.querySelector('#progress') as HTMLElement;

  // btn.addEventListener('click', function() {
    const progressVal = {value: val};
  const  input = (progressVal.value > 100) ? 100 : progressVal.value;
  const  borderLen = (input / 100) * 400;
  let backgroundPos;
    console.log(borderLen, totalLength);
  // -500+400 = -100
  // -500+100 = -400
    if (borderLen <= progress.offsetWidth) {
      backgroundPos = 'background-position: ' + (-500 + borderLen) + 'px 0px';
      progress.setAttribute('style', backgroundPos);
    }
    //  else if (borderLen <= (progress.offsetWidth + progress.offsetHeight)) {
    //   backgroundPos = 'background-position: 0px 0px, 495px ' + (-300 + (borderLen - progress.offsetWidth)) + 'px, 500px 295px, 0px 300px';
    //   progress.setAttribute('style', backgroundPos);
    // } else if (borderLen <= (progress.offsetWidth * 2 + progress.offsetHeight)) {
    //   backgroundPos = 'background-position: 0px 0px, 495px 0px, ' + (500 - (borderLen - progress.offsetWidth - progress.offsetHeight)) + 'px 295px, 0px 300px';
    //   progress.setAttribute('style', backgroundPos);
    // } else {
    //   backgroundPos = 'background-position: 0px 0px, 495px 0px, 0px 295px, 0px ' + (300 - (borderLen - (progress.offsetWidth * 2) - progress.offsetHeight)) + 'px';
    //   progress.setAttribute('style', backgroundPos);
    // }
  // });

  }
  // scsad = 0;
  // asdcsd(){

  // this.timer()
  // }


  fzfcsd(questionCounter, MAX_QUESTIONS){
    const progressBarFull = document.getElementById('progressBarFull') as HTMLElement;

// let questionCounter = 5;
// const MAX_QUESTIONS = 10;

 progressBarFull.style.width = `${(questionCounter / MAX_QUESTIONS) * 100}%`;
console.log(progressBarFull.style.width);

  }

  timer(){
    var sec = 20;
    var total = 100;
    var fwe = total/sec;
    var asc = 0;
    const  hbj = this;
    var timer = setInterval(()=>{
      // var self = this;
      console.log(sec, 'sec');
        // document.getElementById('safeTimerDisplay').innerHTML='00:'+sec;
        sec--;
        total = total - fwe;
        if (sec < 0) {
            clearInterval(timer);
        }
        // let val = total/100;
        console.log(total,sec, 'total');
        // hbj.csacsd(val);
        this.fzfcsd(sec,20);
        // this.dfgdrbzd(total)
    }, 1000);
}
}
