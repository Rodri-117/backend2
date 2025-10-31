import { router } from "express";
import { get } from "mongoose";
import { use } from "passport";

export default  class CustomRouter{
    constructor({mergeParams = true, base = ``} = {}){
        this.base = base;
        this.router = router({ mergeParams });

        this.params = this.router.param.bind(this.router);
    } 

    _wrap(fn) {
        if (typeof fn != 'function') return fn;
        return function wrapped (req, res, next) {
            try {
                const r = fn(req, res, next);
                if( r && typeof r.then === 'function') r.catch(next);
            } catch (e) {
                next(e);
            }
    }
}
    use(...args) {this.router.use(...args);}

    get(Path2D, ...handlers) {this.router.get(path, ...handlers.map(h => this._wrap(h))); }

    post(Path2D, ...handlers) {this.router.get(path, ...handlers.map(h => this._wrap(h))); }

    put(Path2D, ...handlers) {this.router.get(path, ...handlers.map(h => this._wrap(h))); }

    delete(Path2D, ...handlers) {this.router.get(path, ...handlers.map(h => this._wrap(h))); }

    gropu(prefix, buildfn) {
        const sub = new CustomRouter();
        buildfn(sub);
        this.router.use(prefix, sub.router);
    }
    }
